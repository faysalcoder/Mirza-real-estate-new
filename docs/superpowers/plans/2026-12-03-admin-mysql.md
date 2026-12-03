# Mirza Real Estate v2: Admin dashboard on MySQL, Implementation Plan (Plan 2 of 4)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Put every piece of site content and every lead in MySQL and give the client a private `/admin` dashboard, inside the existing Next.js app, that manages all of it, with the public site reading from the database and updating on the next request after a save.

**Architecture:** Drizzle ORM (`mysql2`) owns the schema and SQL migrations; `src/data/index.ts` keeps its getter names and becomes cached Drizzle queries tagged per collection. Public routes move into an `app/(site)` route group; `app/admin` has its own layout, Better Auth sessions with `admin`/`editor` roles, server components for screens and server actions (zod-validated) for writes, each write calling `updateTag`. Uploads go through a storage module (local driver) served by `/media/[...path]`.

**Tech Stack:** Next.js 16.5 (Cache Components on), React 19.3, TypeScript, Tailwind v4, Drizzle ORM + drizzle-kit, mysql2, Better Auth (+ admin plugin), zod, Tiptap, sanitize-html, image-size, tsx, Vitest 3, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-03-mirza-admin-design.md` (the authority for this plan), on top of `docs/superpowers/specs/2026-12-03-mirza-site-design.md`. Front-end map: `docs/design/HANDOFF.md`.

## Global Constraints

- One connection string `DATABASE_URL`; must run on MariaDB 10.4 (local XAMPP, `mysql://root:@localhost:3306/mirza`) and MySQL 8 / MariaDB 10.11+ (production). No JSON-path SQL; JSON columns are read and written whole.
- Never touch other databases on the server (`library_v2`, `nomp`, `reunion_db`, `surprise_cms`, `test`, …). Scripts create and use only `mirza` and `mirza_test` / `mirza_test_empty`.
- Cache Components stays on. Every public database read runs inside a `"use cache"` function with `cacheTag(<collection>)` and `cacheLife("max")`; every admin write calls `updateTag` for each affected tag. Never call `new Date()` in server components (use `getNow()`).
- Save on a published item updates the live site; Draft/Published only controls visibility; no working copies (spec 7.2).
- Sample listings are seeded as drafts in `mirza` (spec 7.8); only the test database publishes them.
- Roles: `admin` = everything; `editor` = all content and leads, never Users, Site settings, Navigation. Checked on the server in every admin page and every admin action.
- Public pages must look as they do on `main` (Task 12 screenshots, `e2e/design.spec.ts`); every Plan 1 suite stays green.
- Rich text is sanitised on save with one allow-list (`p h2 h3 strong em a ul ol li blockquote img br`; `a[href]` http/https/mailto/tel only; `img[src]` under `/media/` only; no `style`, no event handlers, no iframes).
- Uploads: JPEG, PNG, WebP, AVIF up to 10 MB; PDF up to 20 MB; stored under `UPLOAD_DIR` (default `storage/uploads`, git-ignored) with random names; served by `/media/[...path]` with the stored content type and `X-Content-Type-Options: nosniff`.
- Admin UI copy is plain English for a non-technical client: no "slug", "ID", "JSON", "record" in labels (say "Web address", "Item"); every field has help text.
- Commit after every task on branch `feature/admin-mysql`, message ending with the session's `Co-Authored-By` line.

## Review Focus

1. An editor (or a signed-out visitor) calling an admin-only page or server action directly, by URL or a crafted request, must get refused on the server, not just miss a link. Test: Task 5 Step 1 (`e2e/admin-auth.spec.ts`).
2. A save in the dashboard must show on the public page at the next request, with no restart or rebuild, including pages that embed the item (a listing on its community page). Test: Task 9 Step 1.
3. Deleting or unpublishing something other content depends on (a team member who authors posts or is a listing agent; a media item in use; a community with listings) must be refused or handled with a plain message, never leave a public page erroring. Test: Task 7 Step 1 (media), Task 10 Step 1 (team member).
4. A lead whose database insert fails must not show the visitor a thank-you. Test: Task 15 Step 1 (`submitLead` with the insert throwing).
5. A new page's web address that clashes with a built-in route or another page, or contains unsafe characters, must be refused with a plain message. Test: Task 12 Step 1 (`validatePageSlug`).

---

### Task 1: Database foundation, schema and migrations

**Files:**
- Create: `drizzle.config.ts`, `src/db/client.ts`, `src/db/schema/{auth,media,listings,communities,team,testimonials,posts,pages,vendors,resources,settings,leads,index}.ts`, `drizzle/*.sql` (generated), `scripts/db-setup.ts`, `src/db/__tests__/schema.test.ts`, `vitest.db-setup.ts`
- Modify: `package.json` (deps + scripts), `.env.example`, `.gitignore` (`storage/`), `vitest.config.ts` (DB tests run in `node` env with `globalSetup: vitest.db-setup.ts`)

**Interfaces:**
- Produces: `db` (Drizzle `MySql2Database<typeof schema>`, lazily created pool from `process.env.DATABASE_URL`) and `schema` from `@/db/client`; scripts `db:generate`, `db:setup` (create database if missing + migrate; arg `--url`), `db:migrate`.
- Tables (all `id int autoincrement` unless noted, all with `createdAt`, `updatedAt`, `updatedBy varchar(36) null`): Better Auth `user` (+ `role varchar(20) default 'editor'`, `banned`), `session`, `account`, `verification` (varchar ids, generated by `npx @better-auth/cli generate` then hand-placed in `auth.ts`); `media` (path, url, mime, size, width, height, alt, credit, licence, sourceUrl, isStandIn bool); `listings` (every 7.2 field; `status` enum listing status; `published` bool; `featured`; `isSample` bool; `communityId` fk null; JSON `features`; `descriptionHtml` text); `listing_images` (listingId, mediaId, position); `listing_agents` (listingId, teamMemberId); `communities` (+ `introHtml`, JSON `highlights`, heroMediaId, `published`); `community_images`; `team_members` (+ `bioHtml`, JSON `languages`, JSON `social`, photoMediaId, `active`, `position`); `testimonials` (+ `approved`); `posts` (+ `bodyHtml`, coverMediaId, authorId fk, JSON `tags`, `published`, `publishedAt` date); `pages` (slug unique, title, description, heroMediaId, heroTitle, heroSubtitle, heroSearch bool, JSON `blocks`, `published`, `reviewStatus` enum pending/approved, `builtIn` bool, seo fields); `vendor_categories` (name unique, position); `vendors` (+ categoryId, address, `active`); `resources` (+ mediaId null, url null, position, `public`); `settings` (`key` varchar pk: `site` | `homepage` | `navigation`, JSON `value`); `leads` (type, name, email, phone, message, preferredContact, JSON `fields`, listingId, communityId, agentId, sourcePage, utmSource/Medium/Campaign/Term/Content, status enum, assignedTo teamMemberId, notesHtml, readAt); `lead_events` (leadId, userId null, kind, detail, at).

- [ ] **Step 1: Write the failing test** `src/db/__tests__/schema.test.ts` (`// @vitest-environment node`): after global setup, `SHOW TABLES` on `mirza_test` contains each table name above; inserting a `listings` row with `features: ["a"]` reads back `["a"]`; `pages.slug` rejects a duplicate.
- [ ] **Step 2: Run** `npx vitest run src/db` — Expected: FAIL (module `@/db/client` missing).
- [ ] **Step 3: Install** `drizzle-orm mysql2 better-auth zod` and dev `drizzle-kit tsx`; write the schema, `drizzle.config.ts` (dialect `mysql`, out `drizzle`), `client.ts`, `scripts/db-setup.ts` (`CREATE DATABASE IF NOT EXISTS <name> CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`, then drizzle `migrate`); `vitest.db-setup.ts` runs it for `mysql://root:@localhost:3306/mirza_test` and sets `DATABASE_URL`. Run `npm run db:generate`.
- [ ] **Step 4: Run** `npx vitest run src/db` — Expected: PASS. Run `npm run db:setup` — Expected: database `mirza` created and migrated.
- [ ] **Step 5: Commit** `feat(db): MySQL schema, migrations and setup script`.

---

### Task 2: Seed from today's content

**Files:**
- Create: `src/db/seed.ts`, `scripts/db-seed.ts`, `src/db/__tests__/seed.test.ts`, `src/lib/html.ts` (`paragraphsToHtml`)
- Modify: `package.json` (`db:seed`), `vitest.db-setup.ts` (seed the test DB)

**Interfaces:**
- Consumes: `db`, `schema` (Task 1); today's `src/data/*.ts` modules and `public/images`, `public/resources`.
- Produces: `seed(db, { samples: "draft" | "published" | "none" }): Promise<void>`, idempotent (upsert by slug / key / path); copies each stand-in image, team photo, logo-free content image and resource PDF into `UPLOAD_DIR` and creates `media` rows (credits from `credits.json`, `isStandIn` for Wikimedia files); `paragraphsToHtml(p: string[]): string` (escaped `<p>` per item). Settings rows `site`, `homepage` (today's home copy from `src/app/page.tsx` and its components), `navigation` (`mainNav`, `popularPages`, footer legal links). Pages: the 3 block pages from `pages.ts` plus `buy`, `sell`, `consulting`, `contact`, `privacy`, `fair-housing`, `standard-operating-procedures`, `accessibility` as `builtIn` pages whose blocks reproduce today's copy (block types from Task 4); fair-housing and SOP `reviewStatus: pending`.

- [ ] **Step 1: Write the failing test** `seed.test.ts`: after `seed(db, { samples: "draft" })` twice: 6 listings all `published = false`, 6 communities, 2 team members, 3 posts, 11 pages, 23 vendor categories, 15 resources, testimonials all `approved = false`, settings keys `site`, `homepage`, `navigation`; `site.phone === "+1 516 373 8609"`; no duplicates after the second run; every `media` row's file exists on disk; `seed(db, { samples: "published" })` makes the 6 listings published.
- [ ] **Step 2: Run** `npx vitest run src/db/__tests__/seed.test.ts` — Expected: FAIL.
- [ ] **Step 3: Implement** `seed` and `scripts/db-seed.ts` (`--samples=draft|published|none`, default `draft`).
- [ ] **Step 4: Run** the test — Expected: PASS. Run `npm run db:seed` on `mirza` — Expected: completes, re-run adds nothing.
- [ ] **Step 5: Commit** `feat(db): idempotent seed from the current site content`.

---

### Task 3: Public data layer on MySQL

**Files:**
- Modify: `src/data/index.ts`, `src/data/types.ts`, every component that prints the changed fields (`components/listings/*`, `communities/*`, `team/*`, `blog/*`, `blocks/*`, `app/**/page.tsx`), `src/data/__tests__/data.test.ts`, `src/data/__tests__/standins.test.ts` (delete: the toggle is gone), `playwright.config.ts`, `playwright.empty.config.ts`
- Create: `src/components/ui/RichText.tsx`, `src/data/queries/*.ts` (one file per collection), `src/data/tags.ts`, `e2e/global-setup.ts`

**Interfaces:**
- Consumes: `db`, `seed` (Tasks 1–2).
- Produces: same getter names and query parameters as today (`getSite`, `getListings(query)`, `getListing`, `getCommunities`, `getCommunity`, `getTeam`, `getTeamMember`, `getTestimonials`, `getPosts`, `getPost`, `getVendors`, `getResources`, `getPage`, `slugExists`) plus `getHomepage(): Promise<Homepage>` and `getNavigation(): Promise<Navigation>`; each is `"use cache"` + `cacheTag(tag)` + `cacheLife("max")` with tags `site`, `homepage`, `navigation`, `listings`, `communities`, `team`, `testimonials`, `posts`, `pages`, `vendors`, `resources`, `media`, exported from `src/data/tags.ts` as `TAGS` and the union type `Tag`. Public getters return published / approved / active / public rows only. Type changes: `Listing.description`, `Community.intro`, `TeamMember.bio`, `Post.body` become HTML `string`; `richText` and `imageText` blocks carry `html`; `Listing` gains `hoaMonthly?`, `videoUrl?`, `tourUrl?`, `seoTitle?`, `seoDescription?`; `Community` gains `gallery: Image[]`; `TeamMember` gains `social`; `Vendor` gains `address?`; `Page` gains `reviewStatus`, `heroSearch`, `builtIn`, SEO. `RichText({ html, className? })` renders sanitised HTML with the site's prose styles. `showStandIns()` and `NEXT_PUBLIC_SHOW_STANDINS` are removed.
- Test databases: Playwright `globalSetup` runs `db:setup` + `seed(samples: "published")` on `mirza_test`; the dev `webServer` runs `next dev -p 3100` with `DATABASE_URL=…/mirza_test` and `baseURL` `http://localhost:3100`; the empty config builds against `mirza_test_empty` seeded with `samples: "none"`.

- [ ] **Step 1: Write the failing tests**: rewrite `data.test.ts` (`// @vitest-environment node`) against the seeded `mirza_test`: same assertions as today (6 listings with published samples, 6 communities by slug, team order, 0 approved testimonials, 3 posts newest first, phone, 23 vendor categories alphabetical, resources 8 + tools), plus: an unpublished listing is not returned by `getListings()` or `getListing()`, `slugExists("listing", <draft slug>)` is false, `getNavigation().main` has 7 items. Point Playwright at the test DB (config above).
- [ ] **Step 2: Run** `npm test` and `npm run e2e` — Expected: data tests FAIL (getters still read mock modules); e2e may pass (still mock data) — that is fine, they are the regression net for Step 3.
- [ ] **Step 3: Implement** the queries and the type changes; replace `string[]` paragraph rendering with `RichText`; read header nav, footer and home copy from `getNavigation` / `getHomepage` / `getSite`; `generateStaticParams` read slugs from the DB.
- [ ] **Step 4: Run** `npm test`, `npm run e2e`, `npm run e2e:empty`, `npm run build` (with `DATABASE_URL` set) — Expected: all PASS; `npm run e2e:shots` and compare against the committed screenshots: no visible change.
- [ ] **Step 5: Commit** `feat(data): public site reads MySQL through cached, tagged getters`.

---

### Task 4: Every content page on blocks, client-created pages

**Files:**
- Create: `src/components/blocks/{LeadFormBlock,CardsBlock,ListingsBlock,TeamBlock,TestimonialsBlock}.tsx`, `src/app/(site)/[slug]/page.tsx`, `src/lib/pages.ts`, `src/lib/__tests__/pages.test.ts`, `e2e/pages.spec.ts`
- Modify: `src/data/types.ts` (`Block` union), `src/components/blocks/RenderBlocks.tsx`, `src/components/blocks/PageFromBlocks.tsx` (hero search flag, review attribute), the 11 built-in page routes (each becomes `PageFromBlocks` of its record), `src/proxy.ts` + `slugExists("page", …)`, `src/app/sitemap.ts`
- Move: every public route into `src/app/(site)/` with a layout holding `Footer` and `PhoneBar`; root `layout.tsx` keeps only `<html>`, `<body>`, fonts, metadata

**Interfaces:**
- Produces: `Block` gains `{ type: "leadForm"; heading; intro?; formType: LeadType; submitLabel; faq?: {q,a}[] }`, `{ type: "cards"; heading; intro?; items: { title; text; href?; label?; image?: Image }[] }`, `{ type: "listings"; heading; source: "featured" | "latest" | "community"; communitySlug?; limit: number }`, `{ type: "team"; heading }`, `{ type: "testimonials"; heading; agentSlug? }`; `RESERVED_PATHS: string[]` (every top-level built-in segment: `buy sell listings communities about consulting resources vendors blog contact privacy fair-housing standard-operating-procedures accessibility credits admin media api preview sitemap.xml robots.txt`); `validatePageSlug(slug: string, existing: string[]): { ok: true } | { ok: false; message: string }` (lowercase letters, digits, single hyphens, 2–60 chars, not reserved, not taken; messages in plain English). Fair-housing and SOP `<main>` keep `data-review="pending"` while `reviewStatus` is `pending`.

- [ ] **Step 1: Write the failing tests**: `pages.test.ts`: `validatePageSlug("open-house-tips", [])` ok; `"Buy"`, `"buy"`, `"admin"`, `"a"`, `"open--house"`, `"../x"`, `"tips"` with `existing: ["tips"]` each refused with a non-empty message. `e2e/pages.spec.ts`: a page seeded in the test DB as `slug: "test-landing"`, published, renders at `/test-landing` with its hero and blocks; `/test-landing-draft` (unpublished) is 404 with status 404; `/buy`, `/sell`, `/consulting`, `/contact` still pass their Plan 1 specs.
- [ ] **Step 2: Run** `npx vitest run src/lib/__tests__/pages.test.ts` and `npx playwright test e2e/pages.spec.ts` — Expected: FAIL.
- [ ] **Step 3: Implement** the route-group move, block types, built-in pages from records (seed from Task 2 updated so `/buy`, `/sell`, `/consulting`, `/contact`, legal pages reproduce today's sections and copy), catch-all route, proxy and sitemap entries.
- [ ] **Step 4: Run** `npm test`, `npm run e2e`, `npm run e2e:empty`; `npm run e2e:shots` and compare `buy`, `sell`, `consulting`, `contact`, legal pages to the committed screenshots — Expected: all PASS, no visible change.
- [ ] **Step 5: Commit** `feat(pages): every content page is a database page; client-created pages`.

---

### Task 5: Sign-in, roles and the admin shell

**Files:**
- Create: `src/lib/auth.ts`, `src/lib/auth-client.ts`, `src/app/api/auth/[...all]/route.ts`, `src/lib/admin/guard.ts`, `src/app/admin/layout.tsx`, `src/app/admin/login/page.tsx`, `src/app/admin/(panel)/layout.tsx` (sidebar, top bar), `src/app/admin/(panel)/page.tsx` (Overview placeholder until Task 16), `src/components/admin/ui/*` (Sidebar, PageHeader, DataTable, Field, Toggle, Select, Button, Toast, EmptyState, ConfirmDialog), `scripts/admin-create.ts`, `e2e/admin-auth.spec.ts`, `e2e/helpers/admin.ts`
- Modify: `src/proxy.ts` (redirect `/admin/*` except `/admin/login` to login when no session cookie), `package.json` (`admin:create`), `.env.example` (`BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`), `e2e/global-setup.ts` (create `admin@test.local` and `editor@test.local`)

**Interfaces:**
- Produces: `auth` (Better Auth, email+password, sign-up disabled, admin plugin with roles `admin` and `editor`, default `editor`); `requireUser(): Promise<AdminUser>` (redirects to `/admin/login`), `requireRole(role: "admin"): Promise<AdminUser>` (throws `notFound`-style 403 page for editors) — every admin page and action starts with one of these; `AdminUser = { id; name; email; role: "admin" | "editor" }`; `e2e/helpers/admin.ts` exports `signInAs(page, "admin" | "editor")`. Sidebar items: Overview, Leads, Listings, Communities, Team, Testimonials, Blog posts, Pages, Vendors, Forms and resources, Media library, then (admin only) Homepage, Site settings, Navigation, Users. Homepage is visible to editors too (spec table).
- `admin:create` prompts for name, email, password (min 10 chars) and role, refuses an existing email.

- [ ] **Step 1: Write the failing test** `admin-auth.spec.ts` (desktop): `/admin` signed out redirects to `/admin/login`; wrong password shows "Email or password is incorrect"; admin signs in and sees "Overview" and the Users link; editor signs in, has no Users / Site settings / Navigation links, and `GET /admin/users`, `/admin/settings`, `/admin/navigation` show the 403 page; a `POST` to an admin server action with no session cookie is refused (no data change) — use the Users "create" action id read from the admin page for the request; sign out returns to login. (Review Focus 1.)
- [ ] **Step 2: Run** `npx playwright test e2e/admin-auth.spec.ts` — Expected: FAIL.
- [ ] **Step 3: Implement** Better Auth with the Drizzle MySQL adapter (`nextCookies()` plugin), the guard, login page, shell and UI kit (Tailwind, site tokens, Open Sans 15px, Bebas only for the logo and page titles), `admin:create`.
- [ ] **Step 4: Run** the spec — Expected: PASS. `npm run e2e` still green.
- [ ] **Step 5: Commit** `feat(admin): sign-in, roles and the dashboard shell`.

---

### Task 6: Rich text editor and sanitiser

**Files:**
- Create: `src/lib/sanitize.ts`, `src/lib/__tests__/sanitize.test.ts`, `src/components/admin/RichTextEditor.tsx` (client)

**Interfaces:**
- Produces: `sanitizeHtml(html: string): string` (allow-list in Global Constraints); `RichTextEditor({ name, defaultValue, label, help? })` (Tiptap StarterKit limited to the toolbar, Link, Image via `MediaPicker` from Task 7 — until Task 7 lands, an image button that takes a `/media/` URL); posts a hidden input `name` with the HTML. Every action that saves rich text runs `sanitizeHtml`.

- [ ] **Step 1: Write the failing test**: `sanitizeHtml('<p onclick="x()">Hi<script>alert(1)</script></p>')` is `<p>Hi</p>`; `<a href="javascript:alert(1)">x</a>` loses `href`; `<img src="https://evil/x.png">` is removed, `<img src="/media/2026/12/a.jpg" alt="A">` kept; `<iframe>` removed; `<h1>` becomes `<h2>`; `<p style="color:red">` loses `style`.
- [ ] **Step 2: Run** `npx vitest run src/lib/__tests__/sanitize.test.ts` — Expected: FAIL.
- [ ] **Step 3: Implement** with `sanitize-html` and the Tiptap editor (`@tiptap/react @tiptap/starter-kit @tiptap/extension-link @tiptap/extension-image`).
- [ ] **Step 4: Run** — Expected: PASS.
- [ ] **Step 5: Commit** `feat(admin): rich text editor with an allow-list sanitiser`.

---

### Task 7: Media library and uploads

**Files:**
- Create: `src/lib/storage/{index,local}.ts`, `src/app/media/[...path]/route.ts`, `src/app/admin/(panel)/media/page.tsx`, `src/app/admin/(panel)/media/actions.ts`, `src/components/admin/MediaPicker.tsx`, `src/lib/__tests__/storage.test.ts`, `e2e/admin-media.spec.ts`
- Modify: `next.config.ts` (`images.localPatterns` for `/media/**`), `src/app/(site)/credits/page.tsx` (from `media` rows with a credit)

**Interfaces:**
- Produces: `storage.put(file: { name: string; type: string; bytes: Uint8Array }): Promise<{ path: string; url: string }>`, `storage.read(path)`, `storage.remove(path)`; `uploadMedia(formData): Promise<ActionResult<{ id: number }>>` (type and size limits, `image-size` for dimensions, alt required for images); `updateMedia` (alt, credit, licence, source URL, stand-in flag), `replaceMedia(id, formData)` (new file, same item, so every use updates), `deleteMedia` (refused with "This file is used in: …" while referenced by any listing, community, team member, post, page block, resource or setting); `mediaUsage(id): Promise<string[]>`; `MediaPicker({ name, accept: "image" | "pdf", defaultValue?: number, label })`. `ActionResult<T> = { ok: true; data: T } | { ok: false; error: string; fieldErrors?: Record<string, string> }` — the shared return type of every admin action from here on.

- [ ] **Step 1: Write the failing tests**: `storage.test.ts`: `put` writes under `UPLOAD_DIR/YYYY/MM/` with a random name keeping the extension, `read` returns the bytes, `remove` deletes. `admin-media.spec.ts`: admin uploads a JPEG with alt text, sees it in the library with its dimensions, `GET /media/<path>` returns 200 `image/jpeg` with `nosniff`; uploading a `.svg` or an 11 MB image shows a plain error; deleting the seeded Manhasset community hero is refused with a message naming the community (Review Focus 3); `/credits` lists the seeded Wikimedia credits.
- [ ] **Step 2: Run** both — Expected: FAIL.
- [ ] **Step 3: Implement**.
- [ ] **Step 4: Run** — Expected: PASS; `npm run e2e` green.
- [ ] **Step 5: Commit** `feat(admin): media library, uploads and the media route`.

---

### Task 8: Shared editing machinery

**Files:**
- Create: `src/lib/admin/{actions,slug,revalidate,list}.ts`, `src/lib/admin/__tests__/{slug,list}.test.ts`, `src/components/admin/{ItemForm,ListEditor,ReorderList,PublishBar,StatusBadge}.tsx`

**Interfaces:**
- Produces: `adminAction(schema: ZodType, handler, { role?: "admin" }): (prev, formData) => Promise<ActionResult>` (session + role check, zod parse with plain-English field errors, sets `updatedBy` and `updatedAt`, catches DB errors into `{ ok: false, error }`); `Tag` from `src/data/tags.ts` (Task 3); `slugify(text: string): string` and `uniqueSlug(table, base, exceptId?)`; `refresh(...tags: Tag[])` wraps `updateTag`, with `TAGS_FOR` mapping each collection to the tags it affects (`listings` → `listings`, `communities`, `team`; `team` → `team`, `listings`, `posts`; `media` → `media` + every content tag); `listQuery({ table, search, filters, sort, page, pageSize: 25 })`; `ListEditor` (add/remove/reorder rows of simple fields: features, highlights, languages, FAQ, cards), `ReorderList` (Up/Down buttons, keyboard accessible), `PublishBar` (Save, Publish/Unpublish, Preview link, last saved by/at).

- [ ] **Step 1: Write the failing tests**: `slugify("123 Main St, Great Neck!")` is `"123-main-st-great-neck"`; `slugify("Café Été")` is `"cafe-ete"`; `uniqueSlug` appends `-2`, `-3` against the test DB; `listQuery` returns page 2 of 30 seeded rows as 5 items with `total: 30`.
- [ ] **Step 2: Run** — Expected: FAIL. **Step 3: Implement**. **Step 4: Run** — Expected: PASS.
- [ ] **Step 5: Commit** `feat(admin): shared actions, slugs, list queries and editing components`.

---

### Task 9: Listings screens

**Files:**
- Create: `src/app/admin/(panel)/listings/{page,new/page,[id]/page,actions}.tsx|ts`, `src/lib/admin/schemas/listing.ts`, `e2e/admin-listings.spec.ts`

**Interfaces:**
- Consumes: Tasks 5–8. Produces: `saveListing`, `setListingPublished(id, published)`, `deleteListing` (actions via `adminAction`); list columns: photo, address, price, status, published, featured, updated; filters: status, published, community, agent; search: address, MLS number.
- Form groups: Basics (title, status, price, type, featured, open house), Address (street, city, state default NY, zip, latitude, longitude with help "Until map search arrives, copy from Google Maps"), Details (beds, baths, sqft, lot, year built, taxes, HOA per month), Description (rich text), Features (list), Photos (ordered, from the library), Links (video, virtual tour, MLS number, external listing URL), Relations (community, agents), Sold (date, price, help "Kept private; the site shows a Sold badge"), Search engines (title, description), Advanced (web address).

- [ ] **Step 1: Write the failing test** `admin-listings.spec.ts`: admin creates a listing "12 Test Lane, Bayside" (price 999000, 3 beds, 2 baths, 1500 sqft, community Bayside, one photo), saves as draft → `/listings` does not show it and its URL is 404; publishes → appears on `/listings`, on `/communities/bayside` and at its URL with the price; edits price to 1,050,000 and the public page shows `$1,050,000` on the next load (Review Focus 2); unpublishes → URL is 404 again; required-field error "Enter a price" appears under Price when empty.
- [ ] **Step 2: Run** — Expected: FAIL. **Step 3: Implement**. **Step 4: Run** — Expected: PASS.
- [ ] **Step 5: Commit** `feat(admin): listings`.

---

### Task 10: Communities, team and testimonials screens

**Files:**
- Create: `src/app/admin/(panel)/{communities,team,testimonials}/…` (list, new, edit, actions), schemas, `e2e/admin-people-places.spec.ts`

**Interfaces:**
- Produces: `saveCommunity`, `setCommunityPublished`, `deleteCommunity` (refused while listings point to it: "Move or delete its N listings first"); `saveTeamMember`, `setTeamMemberActive`, `moveTeamMember(id, "up" | "down")`, `deleteTeamMember` (refused while the person authors posts or is a listing agent, naming them); `saveTestimonial`, `setTestimonialApproved`, `deleteTestimonial`.

- [ ] **Step 1: Write the failing test**: editor edits the Manhasset tagline and sees it on `/communities/manhasset`; adds a gallery photo and the community page shows the photo strip; admin moves Mamun above Nazneen and `/about/team` order follows; deleting Nazneen is refused with a message naming her posts (Review Focus 3); a new testimonial stays off `/about/testimonials` until Approved, then shows; deactivating a team member removes them from `/about/team` and their URL 404s.
- [ ] **Step 2: Run** — Expected: FAIL. **Step 3: Implement**. **Step 4: Run** — Expected: PASS.
- [ ] **Step 5: Commit** `feat(admin): communities, team and testimonials`.

---

### Task 11: Blog posts with preview

**Files:**
- Create: `src/app/admin/(panel)/posts/…`, `src/app/(site)/preview/[kind]/[id]/page.tsx`, `src/lib/admin/schemas/post.ts`, `e2e/admin-posts.spec.ts`

**Interfaces:**
- Produces: `savePost`, `setPostPublished`, `deletePost`; preview route `/preview/{post|page|listing}/{id}` — signed-in users only (others 404), never cached (reads outside `"use cache"`), renders the public page component for the unpublished record with a fixed "Preview — not published" bar, `robots: noindex`.

- [ ] **Step 1: Write the failing test**: editor writes a draft post with a heading, a bold word and an image in the body; Preview shows it with the bar; signed out, the preview URL is 404; the public URL is 404 until Publish, then shows it on `/blog`, `/blog/category/<category>` and at its URL with the formatting; pasting `<script>` into the body never reaches the page.
- [ ] **Step 2: Run** — Expected: FAIL. **Step 3: Implement**. **Step 4: Run** — Expected: PASS.
- [ ] **Step 5: Commit** `feat(admin): blog posts with preview`.

---

### Task 12: Pages editor (blocks) and new pages

**Files:**
- Create: `src/app/admin/(panel)/pages/…`, `src/components/admin/blocks/*` (one editor per block type), `src/lib/admin/schemas/page.ts`, `e2e/admin-pages.spec.ts`

**Interfaces:**
- Consumes: `validatePageSlug`, `RESERVED_PATHS` (Task 4). Produces: `savePage` (built-in pages: web address locked), `setPagePublished` (built-in pages cannot be unpublished or deleted), `setPageReviewStatus`, `deletePage`; block editor: "Add a section" menu with every block type and a plain description, per-section Up / Down / Remove, each section's fields.

- [ ] **Step 1: Write the failing test**: editor changes the `/buy` FAQ's first answer and the page shows it; moves the "How buying works" section above the listings section and `/buy` shows the new order; creates page "Open house tips" at `open-house-tips` with a rich-text and a call-to-action section, publishes, sees it at `/open-house-tips` and in `/sitemap.xml`; tries web address `buy` and `about` and gets "This web address is already used by the site" (Review Focus 5); marks Fair housing "Approved" and `data-review` disappears from that page.
- [ ] **Step 2: Run** — Expected: FAIL. **Step 3: Implement**. **Step 4: Run** — Expected: PASS.
- [ ] **Step 5: Commit** `feat(admin): page sections editor and new pages`.

---

### Task 13: Vendors and forms/resources screens

**Files:**
- Create: `src/app/admin/(panel)/{vendors,resources}/…`, schemas, `e2e/admin-directory.spec.ts`

**Interfaces:**
- Produces: `saveVendor`, `setVendorActive`, `deleteVendor`; `saveVendorCategory`, `moveVendorCategory`, `deleteVendorCategory` (refused while vendors use it); `saveResource` (exactly one of PDF or external link, plain error otherwise), `moveResource`, `setResourcePublic`, `deleteResource`.

- [ ] **Step 1: Write the failing test**: add vendor "Test Plumbing" (Plumber, phone, address) and `/vendors` shows it under Plumber with the address; add category "Pest control" and it appears in order; add a resource with a PDF upload and `/resources` links the `/media/…` file; a resource with both or neither PDF and link is refused.
- [ ] **Step 2: Run** — Expected: FAIL. **Step 3: Implement**. **Step 4: Run** — Expected: PASS.
- [ ] **Step 5: Commit** `feat(admin): vendors and forms library`.

---

### Task 14: Site settings, homepage and navigation

**Files:**
- Create: `src/app/admin/(panel)/{settings,homepage,navigation}/…`, `src/lib/admin/schemas/{site,homepage,navigation}.ts`, `e2e/admin-settings.spec.ts`

**Interfaces:**
- Produces: `saveSite` (admin), `saveHomepage` (admin + editor), `saveNavigation` (admin); site form groups: Business, Contact and hours, Links (IDX, valuation, mortgage, DPA, Heroes, Fair Housing), Compliance (licence line, MLS disclaimer), Social, Lead notifications (recipient emails, stored for Plan 3). Navigation editor: header items with optional dropdown children (label + page picker or web address), footer popular pages, footer legal links, each reorderable.

- [ ] **Step 1: Write the failing test**: admin changes the phone to `+1 516 555 0100` and the footer and `/contact` show it; editor changes the home hero heading and `/` shows it; admin adds "Open house tips" to the About dropdown and the header shows it (desktop) and the mobile menu shows it (mobile project); an invalid email in recipients shows "Enter a valid email".
- [ ] **Step 2: Run** — Expected: FAIL. **Step 3: Implement**. **Step 4: Run** — Expected: PASS.
- [ ] **Step 5: Commit** `feat(admin): site settings, homepage and navigation`.

---

### Task 15: Leads stored and the leads inbox

**Files:**
- Create: `src/db/leads.ts`, `src/app/admin/(panel)/leads/{page,[id]/page,actions,export/route}.ts(x)`, `src/lib/csv.ts`, `src/lib/__tests__/{csv,submit-lead}.test.ts`, `e2e/admin-leads.spec.ts`
- Modify: `src/app/actions/leads.ts`, `src/components/forms/LeadForm.tsx` and `ValuationSteps.tsx` (hidden `utm_*` fields read from the landing URL, kept in `sessionStorage`)

**Interfaces:**
- Produces: `insertLead(lead: ValidLead & { utm: Utm }): Promise<number>` (`ValidLead` = the `lead` returned by `validateLead`, exported from `src/lib/leads.ts`; `Utm = { source?; medium?; campaign?; term?; content? }`); `submitLead` returns `{ status: "error", message: "We couldn't send your message. Please call us at <phone>." }` when `insertLead` throws; `setLeadStatus(id, status)`, `assignLead(id, teamMemberId | null)`, `saveLeadNotes(id, html)`, `markLeadRead(id)` — each appends a `lead_events` row; `toCsv(rows: Record<string, unknown>[]): string` escaping quotes and prefixing `'` to cells starting with `= + - @`; `GET /admin/leads/export?…filters` (signed-in only) streams the CSV; sidebar badge = unread count; the lead detail has a "Reply by email" link (`mailto:` with the lead's email and a subject naming the lead type).

- [ ] **Step 1: Write the failing tests**: `submit-lead.test.ts` with `vi.mock("@/db/leads")` making `insertLead` reject: result has `status: "error"` and no success message (Review Focus 4); with it resolving: `status: "success"`. `csv.test.ts`: `toCsv([{ a: '=SUM(1)', b: 'x,"y"' }])` is `a,b\r\n"'=SUM(1)","x,""y"""`. `admin-leads.spec.ts`: submit the `/contact` form on the site; the lead shows in the inbox with the badge count 1; open it (badge 0), set status Contacted, assign Nazneen, add a note — the activity log lists all three with the user's name; filter by status; Export downloads a CSV containing the lead's email; a valuation submitted from `/sell/home-valuation?utm_source=test` shows `test` as source.
- [ ] **Step 2: Run** — Expected: FAIL. **Step 3: Implement**. **Step 4: Run** — Expected: PASS.
- [ ] **Step 5: Commit** `feat(leads): store every lead; inbox with status, assignment, notes, history and export`.

---

### Task 16: Overview and users

**Files:**
- Create: `src/app/admin/(panel)/page.tsx` (replace placeholder), `src/app/admin/(panel)/users/…`, `src/db/stats.ts`, `e2e/admin-overview.spec.ts`

**Interfaces:**
- Produces: `getOverview(): Promise<{ newLeads; leadsThisWeek; activeListings; publishedPosts; pagesAwaitingReview: { title; href }[]; recentLeads: LeadRow[] }>` (`LeadRow` = Drizzle select type of `leads`) (week from `getNow()`); quick status change on recent leads reuses `setLeadStatus`; shortcuts Add listing / Add post / Add testimonial. Users (admin only, via Better Auth admin plugin): list, invite (name, email, role, temporary password shown once), change role, deactivate (ban), reset password; an admin cannot deactivate or demote themselves.

- [ ] **Step 1: Write the failing test**: on the seeded `mirza_test`, Overview shows 0 new leads, 6 active listings and 3 published posts, and lists Fair housing and SOP as awaiting review; after a site form submission New leads is 1 and the lead is in Recent leads; admin invites `new.editor@test.local` as editor, that user signs in with the temporary password and has no Users link; admin cannot deactivate themselves.
- [ ] **Step 2: Run** — Expected: FAIL. **Step 3: Implement**. **Step 4: Run** — Expected: PASS.
- [ ] **Step 5: Commit** `feat(admin): overview and users`.

---

### Task 17: New fields on the site

**Files:**
- Modify: `src/components/listings/{FactsRow,MortgageCalculator,ListingCard}.tsx`, `src/app/(site)/listings/[slug]/page.tsx`, `src/app/(site)/communities/[slug]/page.tsx`, `src/components/team/AgentHeroCard.tsx`, `src/app/(site)/vendors/page.tsx`, page metadata for SEO fields; Create: `e2e/new-fields.spec.ts`

**Interfaces:**
- Consumes: the Task 3 type additions. Produces nothing new for later tasks.

- [ ] **Step 1: Write the failing test** (data set in the test seed): a listing with `hoaMonthly: 350` shows "HOA $350/mo" in the facts and the calculator's HOA field is prefilled with 350; with `videoUrl` and `tourUrl` the listing page shows "Watch the video" and "Take the virtual tour" links (external, `noopener`); a sold listing shows a "Sold" badge and never its sold price; a community with gallery images shows the strip; an agent with social links shows the icons; a vendor with an address shows it; a listing with an SEO title uses it in `<title>`.
- [ ] **Step 2: Run** — Expected: FAIL. **Step 3: Implement** in the existing components' style. **Step 4: Run** `npm run e2e` and `npm run e2e:shots` (review changed pages) — Expected: PASS.
- [ ] **Step 5: Commit** `feat(site): show HOA, video and tour links, galleries, social links, vendor addresses, SEO fields`.

---

### Task 18: Documentation and handover notes

**Files:**
- Modify: `docs/DEVELOPMENT.md` (setup with XAMPP: `npm run db:setup`, `db:seed`, `admin:create`; scripts table; test databases; Windows/XAMPP notes), `docs/design/HANDOFF.md` (data now in MySQL, admin map, what Plan 3 attaches where), `README.md` (quick start), `.env.example`
- Create: `docs/admin-guide.md` (for the client: one page per screen, plain English, how to publish, how preview works, what review status means)

- [ ] **Step 1: Verify** from a clean clone of the branch: `npm install`, `npm run db:setup`, `npm run db:seed`, `npm run admin:create`, `npm run dev`, sign in, edit a listing — every step works as written in `DEVELOPMENT.md`. Run `npm test`, `npm run e2e`, `npm run e2e:empty`, `npm run build`, `npm run typecheck` — Expected: all PASS.
- [ ] **Step 2: Commit** `docs: MySQL setup, admin guide and handoff for Plan 3`.
