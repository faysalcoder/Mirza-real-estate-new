# Mirza Real Estate v2: admin dashboard on MySQL (design)

Date: 2026-12-03. Status: approved by the user 2026-12-03 (MySQL, admin inside the Next.js app, every page editable plus new pages, Save is live). Supersedes the Payload parts of `2026-12-03-mirza-site-design.md` (sections 7.1 stack, 7.4 content model storage, 7.5 dashboard, phase 1/3 of section 9); everything else in that spec still holds. Front end already built: `docs/design/HANDOFF.md`.

## 1. Intent and why

The client (Nazneen and Mamun Mirza) must run the whole site themselves: listings, communities, team, reviews, blog, vendors, forms library, page copy, site details, navigation, and every lead that comes in, without a developer. The public site exists (Plan 1) on typed mock data in `src/data`. This design adds the database and the dashboard that replaces that mock data.

Decision (user, 2026-12-03): the database is **MySQL** (the developer's machine runs XAMPP, MariaDB 10.4.32 on port 3306). Payload CMS, chosen in the original spec, has no MySQL adapter (only Postgres, SQLite, MongoDB), so the dashboard is built as part of the Next.js app (user chose this over a Laravel + Filament admin).

## 2. Goals

1. `/admin`: a private dashboard inside the same Next.js app, signed-in users only, that manages every piece of content the public site shows, with no code and no developer.
2. Every public form stores its lead in MySQL; the dashboard has a leads inbox with status, assignment, notes, history and CSV export.
3. The public pages keep working unchanged in look and behaviour; their data now comes from MySQL, and an edit in the dashboard shows on the site at once (no rebuild).
4. A seed command loads today's content (`src/data`) into the database, so the site looks exactly as it does now on day one.
5. Understandable in a 30-minute handover (spec anti-goal): plain labels, help text on every field, one obvious place for each thing.

## 3. Non-goals (this plan)

- Email (lead notifications, auto-replies, password-reset emails), Cloudflare Turnstile, rate limiting on public forms, Google Maps autocomplete and geocoding, GA4: Plan 3.
- Production hosting choice, DNS, deploy pipeline, content load with the client: Plan 4.
- Visitor accounts, CRM sync, review import from Zillow/Google, MLS feed, multi-language (spec section 3).
- Page *layout* design in the dashboard. Editors fill and order content blocks; they do not design pages.

## 4. Anti-goals

- A dashboard that looks or feels like a developer tool (raw JSON, IDs, slugs the client must invent, SQL words).
- Changes on the dashboard that silently fail to appear on the site, or appear only after a redeploy.
- Losing a lead: a form submission that reaches the visitor's "thank you" must be in the database.
- Sample listings published by accident (spec 7.8: never published).
- Locking the project to XAMPP: nothing may depend on Windows paths or XAMPP specifics; production runs on a normal MySQL 8 / MariaDB 10.11+ host.

## 5. Constraints

- **Database:** MySQL protocol, one connection string `DATABASE_URL`. Must run on MariaDB 10.4 (local) and MySQL 8+ (production). Avoid features MariaDB 10.4 lacks (no JSON path queries in SQL; JSON stored and read whole).
- **Next.js 16.5 with Cache Components on** (Plan 1 ruling). Database reads in server components must be inside `"use cache"` functions, or prerendering fails. `next build` prerenders pages, so **the build needs a reachable database**.
- **Uploads after build are not served from `public/`** by `next start`; uploaded files need their own storage and route.
- Windows development machine; production is Linux. No OS-specific code.
- Plan 1's tests (Vitest, Playwright desktop + mobile, empty-state build, production 404 checks) stay green; their data now comes from a seeded test database.
- Brokerage, licence and claims questions (spec section 10) are still open; the dashboard is where the client will answer them (Site Settings), so nothing may hard-code those values any more.

## 6. Approaches

| Approach | Trade-off | Decision |
|---|---|---|
| **Own admin inside the Next.js app** (Drizzle ORM on MySQL, Better Auth, server actions) | One codebase, one language, one deploy; the data functions keep their names so pages barely change; full control of the leads workflow and overview. Every admin screen is built by hand, the most work | **Chosen by the user** |
| Laravel + Filament admin on XAMPP's PHP 8.2, Next.js reads a JSON API | Fastest route to a polished admin; two apps, two languages, two deploys, an API layer and cross-app cache refresh | Rejected |
| Payload CMS 3 (original spec) | Admin generated from the schema | Impossible: no MySQL adapter |
| Directus / Strapi on MySQL | Ready-made admin, no admin code | Rejected: a second product to host and learn; weak fit for the leads workflow and overview |

## 7. The design

### 7.1 Stack (builder's calls, stated)

- **Drizzle ORM** with the `mysql2` driver, schema in TypeScript (`src/db/schema/*`), migrations generated by `drizzle-kit` and committed as SQL (`drizzle/`). Chosen over Prisma: plain SQL migrations a host's MySQL can run, no generated client or binary engine, works on MariaDB 10.4.
- **Better Auth** (email + password) with its Drizzle MySQL adapter: users, sessions and accounts tables in the same database, httpOnly session cookie, built-in login throttling. Two roles: **admin** (everything) and **editor** (all content and leads; no users, no site settings, no navigation).
- **Admin UI**: an `/admin` route group with its own layout (sidebar, top bar, no public header/footer), server components for lists and pages, server actions for every write, **zod** schemas shared by the form and the action. Tailwind with the site's tokens, but set in Open Sans at a readable admin size; Bebas only for the logo and page titles.
- **Rich text**: **Tiptap** editor with a short toolbar (headings 2 to 3, bold, italic, link, bulleted and numbered list, quote, image from the media library). Stored as HTML, sanitised on save (allow-list) and rendered by one `RichText` component on the site.
- **Media**: a storage module with one interface and a local-disk driver now (`UPLOAD_DIR`, default `storage/uploads`, git-ignored), served by a route handler at `/media/[...path]` with long cache headers. An S3-compatible / Vercel Blob driver is added in Plan 4 once hosting is chosen; nothing else changes.

### 7.2 What the dashboard manages

Each item is a list screen (search, filters, sort, pagination, status badges) and an edit screen (grouped fields, help text, Save, and Publish/Unpublish where it applies). Slugs are generated from the title and editable under "Advanced". Images and files are picked from the media library or uploaded in place; alt text is required for images.

| Screen | Holds | Publishing |
|---|---|---|
| **Overview** (landing page) | New leads, leads this week, active listings, published posts; recent leads table with quick status change; shortcuts (Add listing, Add post, Add testimonial) | — |
| **Leads** | Inbox: filter by status and type, search; detail with every submitted field, listing/agent/community link, source page, UTM, status (new, contacted, qualified, appointment set, closed won, closed lost, archived), assigned team member, internal notes, append-only activity log (who changed what, when), "Reply by email" mailto; CSV export of the current filter; unread count badge in the sidebar | Submission data read-only |
| **Listings** | Every field of spec 7.4 (status, price, address, lat/lng typed by hand until Plan 3, type, beds, baths, sqft, lot, year built, taxes, HOA, description (rich text), features list, ordered gallery, video and tour URLs, MLS number, external URL, community, agents, featured, open house, sold date and price, SEO title and description) | Draft / Published |
| **Communities** | Name, tagline, hero image, intro (rich text), highlights, gallery, lat/lng, featured, SEO | Draft / Published |
| **Team** | Name, title, licence number, phone, email, photo, short bio, bio (rich text), languages, social links, review URL, order (drag), active | Active flag |
| **Testimonials** | Client name, quote, rating, source, source URL, service type, agent, date, featured | **Approved** flag (only approved show) |
| **Blog posts** | Title, category, cover, excerpt, body (rich text with images), author (team member), publish date, tags, SEO | Draft / Published, Preview |
| **Pages** | Every content page of the site (see 7.3) plus pages the client creates: title, URL, hero (image, title, subtitle), SEO, review status, and an ordered list of content blocks (add, edit, reorder, remove) | Draft / Published, Preview |
| **Vendors** | Name, category (from a managed category list, seeded with the 23), phone, email, website, address, notes, active | Active flag |
| **Forms and resources** | Title, description, category (seller, buyer, compliance, tools), PDF from the media library or external URL, order, public | Public flag |
| **Media library** | All uploads with thumbnails, alt text, dimensions, file size, "used in" list; replace file; delete blocked while in use. Each item also has **credit, licence, source URL and a "stand-in" flag**; `/credits` is built from the items marked with a credit, and a "Stand-ins still in use" filter is the client's replacement checklist (builder's call: keeps attribution correct once images are replaced or reused) | — |
| **Site settings** (admin) | Every `SiteSettings` field today: brand and legal name, brokerage, licence line, address, phones, email, hours, social links, IDX / instant valuation / mortgage / DPA / Heroes / Fair Housing URLs, MLS disclaimer, service areas, lead notification recipients (stored now, used by Plan 3) | Saved = live |
| **Homepage** (admin, editor) | Hero heading, sub-headline, image, search placeholder, intro paragraph, the three tool tiles and three CTA tiles (title, text, link, image), which communities and team members appear | Saved = live |
| **Navigation** (admin) | Header menu with dropdown children, footer "Popular pages", footer legal links | Saved = live |
| **Users** (admin) | Invite (create with a temporary password), role, deactivate, reset password | — |

Every record stores created/updated time and the user who last changed it.

**What Save and Publish mean** (user decision, 2026-12-03): Save on a published item updates the live site at once, as WordPress's "Update" does. Draft / Published only controls whether an item is visible; Preview shows a draft on the real site before its first publish. There is no separate working copy of a live item.

**New fields show on the site** (builder's call, anti-goal 2: nothing the client types goes nowhere), in the existing components' style: HOA in the listing facts and the mortgage calculator; video and virtual-tour links as buttons on the listing page; a photo strip on community pages when a gallery exists; social icons on agent pages; vendor addresses in the directory; SEO title and description in each page's metadata. **Exception:** sold date and sold price are stored for the team's records but not shown publicly (a "Sold" badge is), because publishing sale prices has NY/MLS advertising rules the client has not confirmed.

### 7.3 Pages: every page editable, new pages allowed (user decision, 2026-12-03)

- **Existing pages move onto blocks.** `/buy`, `/sell`, `/consulting`, `/contact`, `/about`, `/sell/why-list-with-us`, `/sell/seller-guide` and the legal pages (`/privacy`, `/fair-housing`, `/standard-operating-procedures`, `/accessibility`) become Page records. Their routes stay where they are and render the record's blocks; the seed reproduces today's copy and order, so each page looks exactly as now (the Task 12 screenshots and `e2e/design.spec.ts` are the regression check).
- **Block types** grow from today's 8 to what those pages need, matching spec 7.4's list: rich text, stats, steps, features, FAQ, call to action, image and text, download list, plus **lead form** (form type, heading, intro, which fields), **cards** (title, text, link, optional image; used for the DPA and mortgage cards and the consulting services), **listings embed** (featured / by community / latest, how many, with the designed empty state), **team embed**, **testimonials embed** and **search bar**. Pages with data-driven layouts stay coded and read their copy from records: home (Homepage settings), listings index and detail, communities, team and agent pages, testimonials, blog, resources, vendors.
- **New pages**: the client creates a page with a title and a URL (`/their-page`, one level). A catch-all route renders it; URLs that clash with built-in routes or other pages are refused on save with a plain message; published pages join the sitemap and the 404 check; Navigation can link to them.
- **Review status** (spec 7.10): each page has "Needs client/brokerage review" / "Approved". Fair housing and SOP start as needing review (today's `data-review="pending"`), and the overview lists pages awaiting review. It does not hide the page; it is a reminder and a launch checklist.

### 7.4 How the public site reads the database

- `src/data/index.ts` keeps its function names and query parameters (`getListings(query)`, `getPost(slug)` and the rest, plus `slugExists`) and becomes a thin layer over Drizzle queries. Return types stay those in `src/data/types.ts`, except that long-text fields become rich-text HTML (`description`, `intro`, `bio`, `body`, rich-text blocks) and the components that print them switch to `RichText`. New fields from 7.2 (homepage, navigation, HOA, sold price…) are added to the types.
- Public getters return **published / approved / active / public** records only. Each is a `"use cache"` function tagged by collection (`cacheTag("listings")` …) with `cacheLife("max")`. Every dashboard save calls `updateTag` for the affected collections (a listing save also refreshes `communities` and `team` pages that embed listings), so the site updates on the next request without a rebuild.
- The 404 proxy keeps working through `slugExists`, now a single indexed `SELECT` on published slugs.
- **Preview**: editors open a draft post, page or listing on the real site through Next's draft mode; getters skip the published filter and the cache only for that browser.
- `NEXT_PUBLIC_SHOW_STANDINS` goes away: the six sample listings are seeded as **drafts** (spec 7.8); publishing one is a deliberate act in the dashboard.

### 7.5 Leads

`submitLead` (Plan 1's server action, unchanged validation) inserts a `leads` row with the type, every submitted field, the listing/community/agent it came from, the source page, and UTM parameters, then returns the same thank-you states. If the insert fails, the visitor sees an error asking them to call, never a false "thank you". The honeypot still drops bots silently. Email, Turnstile and rate limiting attach here in Plan 3.

### 7.6 Seed and first run

- `npm run db:migrate` applies migrations; `npm run db:seed` loads `src/data` (site settings, homepage and navigation from today's code, team, communities, posts, pages, vendors and categories, resources with the 8 PDFs and stand-in images copied into the media library, testimonials unapproved, sample listings as drafts). Seed is idempotent (re-running does not duplicate).
- `npm run admin:create` creates the first admin from the terminal (email, name, password prompt).
- Local: `DATABASE_URL=mysql://root:@localhost:3306/mirza` on XAMPP (database created by the setup script). Tests use a separate `mirza_test` database, migrated and seeded with the sample listings **published**, so Plan 1's route tests keep their data; the empty-state suite seeds without them.

### 7.7 Security

- Every admin route and every admin server action checks the session and the role on the server (not only by hiding links). Editors get a 403 on users, settings and navigation.
- Uploads: allow-listed types (JPEG, PNG, WebP, AVIF, PDF), size limit (10 MB images, 20 MB PDFs), random file names, served with `Content-Type` from the stored record and `X-Content-Type-Options: nosniff`.
- Rich text sanitised on save and rendered without scripts, iframes or event handlers (video embeds are URLs rendered by the site's own component).
- Lead CSV export escapes formula-leading cells (`=`, `+`, `-`, `@`) against spreadsheet injection.
- Secrets only in env (`DATABASE_URL`, `BETTER_AUTH_SECRET`); `.env.example` documents them.

## 8. Decided vs left to the builder

Decided above: MySQL via Drizzle, Better Auth with two roles, admin inside the app at `/admin`, the screens and fields in 7.2, Save-is-live with draft/publish and preview, every page on blocks plus client-created pages (7.3), cache tags with `updateTag`, leads stored on submit, media storage interface with a local driver, seed and admin-create commands, test databases.

Left to the builder: table and component structure of the admin UI, pagination size, exact Tiptap extensions within the toolbar above, migration file names, the activity-log format, how drag reordering is implemented, image thumbnail generation (or none, using `next/image`), and how the seed maps today's `string[]` paragraphs into HTML.

## 9. Testing

- Vitest: zod schemas, sanitiser, CSV export escaping, slug generation, data-layer mapping (against `mirza_test`).
- Playwright (admin, desktop): sign in; create a new page, publish it, see it at its URL and in the menu, and get a refusal for a URL that clashes with a built-in route; editor cannot open Users or Settings; create and publish a listing and see it on `/listings`; unpublish and see it gone (and its URL 404); edit Site settings phone and see it in the footer; upload an image and use it; submit the contact form on the site and find the lead in the inbox, change its status, export CSV; reorder page blocks and see the order on the page.
- Plan 1's route, design, empty-state and status suites run unchanged against the seeded test database.

## 10. Open questions

1. Production database host (client question 10 in the main spec): GoDaddy MySQL with remote access, a managed MySQL, or a VPS. Affects Plan 4, not this plan, as long as it speaks MySQL 8 / MariaDB 10.11+.
2. Production media storage (S3-compatible, Vercel Blob, or the host's disk): Plan 4; the storage interface keeps this plan independent of it.
