# Mirza Real Estate v2: development guide

This repo is the rebuild of mirzarealestate.com, modelled on shannonmccarthyteam.com, for the client Nazneen and Mamun Mirza (Long Island and Queens, NY). This guide is for whoever continues the work, on any machine, with or without an AI assistant.

## 1. Where things are

| Path | What it is |
|---|---|
| `src/app/` | Next.js 16 App Router pages (every public route is built) |
| `src/components/` | UI: `layout/` (header, footer, mobile menu, phone bar), `ui/` (Button, Container, SectionHeading, HeroBand, Carousel, LegalPage), `home/`, `listings/`, `communities/`, `team/`, `testimonials/`, `blog/`, `forms/` (LeadForm, ValuationSteps), `blocks/` (page builder blocks), `maps/` |
| `src/data/` | Typed mock data layer. `types.ts` mirrors the planned Payload collections; `index.ts` exposes async getters that Plan 2 backs with Payload without changing callers |
| `src/lib/` | `leads.ts` (validation), `mortgage.ts`, `valuation.ts`, `seo.tsx` (JSON-LD), `format.ts`, `now.ts` (cached clock for Cache Components), `fonts.ts` |
| `src/app/actions/leads.ts` | The server action every form posts to. Today it validates and logs; Plan 3 writes to Payload and emails |
| `public/images/stand-ins/` | Free-licence stand-in photos (Wikimedia Commons) with `credits.json`; list in `docs/stand-ins.md` |
| `public/resources/` | The 8 New York forms (PDF) served on `/resources` |
| `e2e/` | Playwright route tests, one spec per area; `design.spec.ts` pins the measured model-site recipes; `screenshots.spec.ts` shoots every route at 1440 and 390 into `docs/design/screenshots/` |
| `src/**/__tests__/` | Vitest unit tests (data layer, leads, mortgage, valuation, SEO, tokens) |
| `docs/superpowers/specs/2026-12-03-mirza-site-design.md` | The approved design spec (the authority) |
| `docs/superpowers/plans/2026-12-03-frontend-design.md` | Plan 1 (this front end), tasks 1 to 12 |
| `docs/superpowers/ledger-2026-12-03-frontend-design.md` | Copy of the execution ledger: which tasks are complete, every ruling made |
| `docs/research/` | Analysis of the old site, the model site (measured design reference), and the client's files |
| `docs/client/` | The client's own documents (seller guide, offer form, NY forms) and reference links. Reference only, never published as-is |
| `docs/CONVERSATION.md` | The conversation that produced this repo, condensed |
| `old-site/` | Mirror of the previous static site (content source, not used by the app) |

## 2. Set up on a new machine

Requirements: Node 22 or 24 (`node -v`), npm 11, Git, and a MySQL 8 / MariaDB 10.4+ server. On Windows the
simplest is XAMPP: open the XAMPP Control Panel and start **MySQL** (root, no password, port 3306).

```bash
git clone https://github.com/faysalcoder/Mirza-real-estate-new.git
cd Mirza-real-estate-new
git checkout feature/admin-mysql    # Plan 2 (admin dashboard on MySQL) is on this branch; main has Plan 1 merged
npm install                         # .npmrc sets legacy-peer-deps (Better Auth's optional peers)
npx playwright install chromium     # for the e2e tests
cp .env.example .env.local          # then set BETTER_AUTH_SECRET (command in the file) and BETTER_AUTH_URL=http://localhost:3000
npm run db:setup                    # creates the "mirza" database and applies drizzle/ migrations
npm run db:seed                     # loads the site content (sample listings stay drafts); safe to re-run
npm run admin:create                # your first dashboard account (name, email, password, role admin)
npm run dev                         # site http://localhost:3000, dashboard http://localhost:3000/admin
```

Uploaded files live in `storage/uploads` (git-ignored) and are served at `/media/...`. The seed copies the
stand-in photos and PDFs there. On a new machine run `db:seed` again after `db:setup`; the database itself is
not in git.

Scripts:

| Command | Does |
|---|---|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` then `npm start` | Production build and server (the build reads the database) |
| `npm run db:setup` / `db:migrate` | Create the database named in `DATABASE_URL` (only `mirza` or `mirza_*`) and apply migrations |
| `npm run db:seed` | Load the content from `src/db/seed-data`; never overwrites existing rows |
| `npm run db:generate` | Write a new migration after changing `src/db/schema` |
| `npm run admin:create` | Create a dashboard account from the terminal |
| `npm test` | Vitest unit tests (migrates and uses the `mirza_test` database, rebuilt each run) |
| `npm run e2e` | Playwright: public pages (desktop 1440 + mobile 390), then the dashboard specs (project `admin`). Starts its own dev server on port 3100 with a fresh `mirza_test` database |
| `npm run e2e:empty` | Production build on an empty database (`mirza_test_empty`, port 3001): empty listings states and real 404 statuses |
| `npm run e2e:shots` | Re-shoots every route at 1440 and 390 into `docs/design/screenshots/` (tracked) |
| `npm run typecheck` / `npm run lint` | TypeScript / ESLint |

One dashboard spec alone: `npx playwright test e2e/admin-listings.spec.ts --project=admin --no-deps`.

Gotchas:
- MySQL must be running for the app, the build and every test.
- Next 16 has `cacheComponents` on. Public data comes from `"use cache"` getters in `src/data/index.ts` tagged per collection; dashboard saves call `refresh()` (`src/lib/admin/revalidate.ts`) so the site updates on the next request. Never read the database directly in a public page.
- `PageProps`/`LayoutProps` types are generated by Next; `tsc` can complain until the dev server or a build has run.
- Unknown slugs get their 404 from `src/proxy.ts` (it also sends signed-out visitors from `/admin` to sign-in). A new dynamic route needs an entry there and in `slugExists`.
- Dashboard forms use `ItemForm`, which submits by hand so React 19 does not wipe the fields when a save is refused.
- The proxy and server actions accept bodies up to 25 MB (uploads): `next.config.ts`.

## 3. Where the work stopped (2026-12-05)

**Plan 1** (public front end) is complete and merged into `main`.

**Plan 2** (`docs/superpowers/plans/2026-12-03-admin-mysql.md`, design `docs/superpowers/specs/2026-12-03-mirza-admin-design.md`)
is in progress on `feature/admin-mysql`. The ledger copy `docs/superpowers/ledger-2026-12-03-admin-mysql.md` lists every
task's commits and every ruling.

- Done (tasks 1 to 11): MySQL schema and migrations, seed, public site on MySQL, every page on editable sections plus
  client-created pages, sign-in with admin/editor roles, rich-text editor, media library, shared editing parts, and the
  Listings, Communities, Team, Testimonials and Blog posts screens (with preview).
- Task 12 (page sections editor and new pages) is **committed** (349a599); its own spec passes and all 20 dashboard tests
  pass when the admin project runs alone. The full `npm test && npm run e2e` gate had two create-and-redirect steps
  (admin-listings, admin-posts) time out once after the public suite; it was being re-run when the work was paused, so
  Task 12 is **not yet marked complete** in the ledger. First thing to do: run the gate again and, if it fails again,
  investigate those two redirects.
- Remaining: 13 vendors and forms library, 14 site settings / homepage / navigation, 15 leads stored and the inbox,
  16 overview and users, 17 new fields on the site, 18 docs and admin guide, then the final whole-branch review and
  finishing the branch.

Next plans after Plan 2: **Plan 3** (email notifications with Resend, Turnstile, rate limiting on forms, Google Maps),
**Plan 4** (content load with the client, hosting and production media storage, DNS cutover, handover).

## 4. Open questions for the client (spec section 10)

Brokerage name (eXp Realty vs VORO Inc.), public name (Mirza Real Estate vs Mirza Real Estate Advisors vs Team Mirza), license numbers and titles, which claims may be published, hero and team photography, lead notification emails and dashboard users, launch communities and listings, existing reviews to import, email/DNS hosting, account ownership and the Vercel Pro cost, launch date. Until answered: `src/data/site.ts` says eXp Realty with a TODO, no stats are shown, compliance pages carry `data-review="pending"`.

## 5. Working with Claude Code on this repo

The repo follows the "superpowers" workflow: brainstorm, spec, plan, execute with TDD, review. The spec is the authority, the plan is its argument, the ledger records every deviation. To resume, paste the prompt in `README.md` (section "Resume with Claude Code"). Keep these habits:
- Write the failing test first (Vitest for logic, Playwright for routes), watch it fail, implement, watch it pass, commit.
- Append a ledger line per task and a `Ruling:` line for every deviation from the plan.
- Commit messages end with the Co-Authored-By line used in this history.
