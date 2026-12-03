# Mirza Real Estate v2: Frontend Implementation Plan (Plan 1 of 4)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the complete public front end of the Mirza Real Estate site as a Next.js app that replicates shannonmccarthyteam.com's design with Mirza's content, running on typed mock data so every route can be reviewed in a browser before the CMS exists.

**Architecture:** Next.js 16 App Router with TypeScript and Tailwind CSS v4. Pages are server components reading from a typed mock-data module (`src/data/`) whose interfaces match the Payload collections in spec 7.4, so Plan 2 swaps the data source without touching components. Forms are client components calling server actions that validate and, for now, log the lead. Playwright end-to-end tests pin each route's structure; Vitest pins data and utility behaviour.

**Tech Stack:** Next.js 16.5, React 19, TypeScript, Tailwind CSS v4, next/font (Bebas Neue, Open Sans), Vitest, Playwright, ESLint.

**Spec:** `docs/superpowers/specs/2026-12-03-mirza-site-design.md` (sections 7.2, 7.3, 7.6, 7.7, 7.8, 7.9). Design reference: `docs/research/model-site-design.md` (measured tokens and section recipes). Content sources: `docs/research/2026-12-03-site-analysis.md`, `old-site/`.

Other plans: Plan 2 Payload collections, admin, seed and data-source swap; Plan 3 dashboard overview, leads workflow, email, Turnstile, maps; Plan 4 content load, QA, DNS cutover, handover.

## Global Constraints

- Design: replicate the model site's structure and type per `docs/research/model-site-design.md`. Accent mapping: model steel blue `#3E5D71` becomes primary green `#143A1C`; gold `#EBAA01` is the accent (badges, hover states, heading underlines, icon discs). Footer `#1F1F1F`. Paper band `#F3F4F2`. Square corners everywhere. Never copy the model's code, images or copy.
- Fonts: Bebas Neue for headings, nav, buttons, labels, intro paragraphs and card text; Open Sans for form inputs, long article bodies and bios (ruling: readability for long text). Both via `next/font/google`.
- Brokerage line is `[BROKERAGE]` placeholder-free: use "eXp Realty" in mock data with a `// TODO client Q1` comment in `src/data/site.ts` only; nothing bracketed renders.
- No stats or superlatives in mock content (spec 7.10). Testimonials in mock data are marked `approved: false` except two clearly labelled sample reviews used only in development, and the reviews section renders only `approved` items.
- Listings surfaces render the designed empty state when there are zero published listings (spec 7.8). Mock data ships with 6 sample listings flagged `isStandIn: true`; a `NEXT_PUBLIC_SHOW_STANDINS` env toggle hides them to exercise the empty state.
- Every image uses `next/image` with width and height. Stand-in photos live in `public/images/stand-ins/` and are listed in `docs/stand-ins.md`.
- Accessibility: landmarks, skip link, keyboard-navigable menus and carousels, visible focus, alt text on every image, AA contrast.
- Each public form: Turnstile placeholder slot (no key yet), honeypot field, server action with validation, success state only after the action resolves.
- Tests: Vitest for `src/data` and `src/lib`; Playwright for routes. `npm test` runs Vitest; `npm run e2e` runs Playwright against `next dev` on port 3000.
- Commit after every task on branch `design/frontend`. Attribution line per the session rule.

## Review Focus

1. Zero listings: `/`, `/buy`, `/listings`, `/communities/[slug]` show the empty state with the MLS search card and a contact CTA, never an empty grid. Test: Task 6 Step 1 e2e runs with `NEXT_PUBLIC_SHOW_STANDINS=false`.
2. Mobile 390px: header collapses to the hamburger, the hero search bar moves below the hero, listing and CTA cards stack, the footer stacks, nothing overflows horizontally. Test: Task 4 Step 1 and Task 5 Step 1 e2e at 390x844 assert `document.documentElement.scrollWidth <= 390`.
3. Keyboard: Tab reaches the skip link first; nav dropdowns open on Enter and close on Escape; the mobile menu traps focus while open. Test: Task 4 Step 1 e2e.
4. Valuation funnel: refreshing on step 2 or 3 keeps entered values (sessionStorage); submitting with an invalid email shows the error under the field and does not advance. Test: Task 7 Step 1 e2e.
5. Unknown slugs: `/listings/nope`, `/communities/nope`, `/blog/nope`, `/about/team/nope` return the site's 404 page with status 404, not a crash. Test: Task 11 Step 1 e2e.

---

### Task 1: Scaffold, fonts, tokens, test runners

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `eslint.config.mjs`, `src/app/layout.tsx`, `src/app/page.tsx` (placeholder), `src/app/globals.css`, `src/lib/fonts.ts`, `vitest.config.ts`, `playwright.config.ts`, `e2e/smoke.spec.ts`, `src/lib/__tests__/tokens.test.ts`, `.env.example`
- Modify: `.gitignore` (add `.next/`, `node_modules/`, `test-results/`, `playwright-report/`, `.env*.local`)

**Interfaces:**
- Produces: `src/lib/fonts.ts` exporting `bebas` and `openSans` (next/font objects with CSS variables `--font-display`, `--font-body`); `globals.css` defining `@theme` tokens `--color-primary: #143A1C`, `--color-accent: #EBAA01`, `--color-ink: #1F1F1F`, `--color-paper: #F3F4F2`, `--font-display`, `--font-body`; npm scripts `dev`, `build`, `start`, `lint`, `test`, `e2e`.

- [ ] **Step 1: Scaffold Next.js into the project root**

```bash
cd f:/project/mirzarsp && npx --yes create-next-app@16.5.0 _scaffold --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm --no-git --turbopack --yes
```

Then move `_scaffold/*` and `_scaffold/.*` (not `.git`) into the root, delete `_scaffold`, merge `.gitignore` entries.

Expected: `npm run build` succeeds from the root.

- [ ] **Step 2: Write the failing token test**

`src/lib/__tests__/tokens.test.ts`:
```ts
import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
describe('design tokens', () => {
  const css = readFileSync('src/app/globals.css', 'utf8');
  it('defines the Mirza palette', () => {
    expect(css).toMatch(/--color-primary:\s*#143A1C/i);
    expect(css).toMatch(/--color-accent:\s*#EBAA01/i);
    expect(css).toMatch(/--color-ink:\s*#1F1F1F/i);
    expect(css).toMatch(/--color-paper:\s*#F3F4F2/i);
  });
  it('maps the display and body font variables', () => {
    expect(css).toMatch(/--font-display:\s*var\(--font-bebas\)/);
    expect(css).toMatch(/--font-body:\s*var\(--font-open-sans\)/);
  });
});
```

- [ ] **Step 3: Install and configure Vitest; run the test to verify it fails**

```bash
npm i -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom
npx vitest run src/lib/__tests__/tokens.test.ts
```

Expected: FAIL (tokens not in `globals.css`).

- [ ] **Step 4: Add fonts and tokens**

`src/lib/fonts.ts`: `Bebas_Neue({ weight: '400', subsets: ['latin'], variable: '--font-bebas' })` and `Open_Sans({ subsets: ['latin'], variable: '--font-open-sans' })`. `layout.tsx` puts both variables on `<html>`. `globals.css`: `@import "tailwindcss";` then `@theme { ... }` with the tokens above, `body { font-family: var(--font-body); color: var(--color-ink); }`, `h1,h2,h3,h4,.display { font-family: var(--font-display); text-transform: uppercase; }`.

- [ ] **Step 5: Run the token test to verify it passes**

```bash
npx vitest run src/lib/__tests__/tokens.test.ts
```

Expected: PASS.

- [ ] **Step 6: Playwright setup with a failing smoke test**

```bash
npm i -D @playwright/test && npx playwright install chromium
```

`playwright.config.ts`: `testDir: 'e2e'`, `webServer: { command: 'npm run dev', url: 'http://localhost:3000', reuseExistingServer: true, timeout: 120000 }`, projects `desktop` (1440x900) and `mobile` (390x844, isMobile true).

`e2e/smoke.spec.ts`:
```ts
import { test, expect } from '@playwright/test';
test('home renders the Mirza title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Mirza Real Estate/);
});
```

Run: `npx playwright test e2e/smoke.spec.ts --project=desktop`. Expected: FAIL (title is the scaffold's).

- [ ] **Step 7: Set the metadata in `layout.tsx`** (`title: { default: 'Mirza Real Estate | Long Island and Queens, NY', template: '%s | Mirza Real Estate' }`) and re-run. Expected: PASS.

- [ ] **Step 8: Commit**

```bash
git add -A && git commit -m "feat: scaffold Next.js app with Mirza tokens, fonts and test runners"
```

---

### Task 2: Typed mock data layer

**Files:**
- Create: `src/data/types.ts`, `src/data/site.ts`, `src/data/listings.ts`, `src/data/communities.ts`, `src/data/team.ts`, `src/data/testimonials.ts`, `src/data/posts.ts`, `src/data/vendors.ts`, `src/data/resources.ts`, `src/data/pages.ts`, `src/data/index.ts`, `src/data/__tests__/data.test.ts`, `public/images/stand-ins/*.jpg`, `public/images/team/mamun.jpg`, `public/images/team/nazneen.jpg`, `public/images/logo.png`, `public/images/logo-white.png`, `docs/stand-ins.md`

**Interfaces:**
- Produces (`types.ts`): `Listing { id, slug, title, status: 'coming-soon'|'active'|'under-contract'|'sold', price, address: { street, city, state, zip }, lat?, lng?, type, beds, baths, sqft, lotSize?, yearBuilt?, description, features: string[], gallery: Image[], mlsNumber?, externalUrl?, communitySlug?, agentSlugs: string[], featured, isStandIn, listedAt, openHouse?: string }`, `Image { src, alt, width, height }`, `Community { slug, name, tagline, hero: Image, intro: string[], highlights: string[], lat, lng, featured }`, `TeamMember { slug, name, title, license?, phone, email, photo: Image, shortBio, bio: string[], languages?: string[], reviewUrl?, order }`, `Testimonial { id, clientName, quote, rating, source, sourceUrl?, serviceType, agentSlug?, date, featured, approved }`, `Post { slug, title, category: 'buyer'|'seller'|'homeowner'|'market', cover: Image, excerpt, body: string[], authorSlug, publishedAt, tags }`, `Vendor { id, name, category, phone?, email?, website?, notes? }`, `Resource { id, title, description, category: 'seller'|'buyer'|'compliance'|'tools', file?: string, url?: string }`, `SiteSettings { brandName, legalName, brokerage, licenseLine, address, phone, sms, email, hours, social, idxSearchUrl, instantValuationUrl, mortgageUrl, dpaUrl, heroesUrl, fairHousingUrl, mlsDisclaimer, serviceAreas: string[] }`.
- Produces (`index.ts`): `getSite()`, `getListings({ featured?, status?, communitySlug?, includeStandIns? })`, `getListing(slug)`, `getCommunities()`, `getCommunity(slug)`, `getTeam()`, `getTeamMember(slug)`, `getTestimonials({ approved: true, agentSlug? })`, `getPosts({ category? })`, `getPost(slug)`, `getVendors()` grouped by category, `getResources()`, `getPage(slug)`. All synchronous now; Plan 2 makes them async with the same signatures (callers `await` from the start).

- [ ] **Step 1: Write the failing data tests** (`src/data/__tests__/data.test.ts`): `getListings({ includeStandIns: false })` returns `[]`; `getListings()` returns 6 with every item `isStandIn === true`; `getCommunities()` returns the 6 spec communities by slug (`manhasset`, `great-neck`, `garden-city`, `jamaica-estates`, `bayside`, `floral-park`); `getTeam()` returns Mamun and Nazneen in order; `getTestimonials({ approved: true })` has length 0 by default; `getPosts()` returns 3 posts sorted newest first; `getSite().phone` equals `+1 516 373 8609`; `getVendors()` returns the 23 categories in alphabetical order; `getResources()` returns 8 compliance files plus 4 tools.

- [ ] **Step 2: Run to verify fail**: `npx vitest run src/data`. Expected: FAIL (module missing).

- [ ] **Step 3: Implement types and data** per the Interfaces block. Content from the research doc and `old-site/` (blog teasers expanded to 4 to 6 paragraphs each, seller guide text into `pages.ts` as blocks `{ type: 'richText' | 'steps' | 'features' | 'faq' | 'cta', ... }`). Copy the logo and team photos from `old-site/images/`. Download 12 free-license stand-in photos (Unsplash or Pexels) into `public/images/stand-ins/` with a `docs/stand-ins.md` table (file, source URL, licence, used on).

- [ ] **Step 4: Run to verify pass**: `npx vitest run src/data`. Expected: PASS.

- [ ] **Step 5: Commit**: `git add -A && git commit -m "feat: typed mock data layer with Mirza content and stand-in images"`.

---

### Task 3: Layout shell: header, footer, primitives

**Files:**
- Create: `src/components/layout/Header.tsx`, `src/components/layout/MobileMenu.tsx` (client), `src/components/layout/NavDropdown.tsx` (client), `src/components/layout/Footer.tsx`, `src/components/layout/PhoneBar.tsx`, `src/components/ui/Container.tsx`, `src/components/ui/Button.tsx`, `src/components/ui/SectionHeading.tsx`, `src/components/ui/HeroBand.tsx`, `src/data/navigation.ts`, `e2e/shell.spec.ts`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Produces: `Button({ variant: 'primary'|'outline'|'ghost', size: 'md'|'lg', href?, ...})`; `SectionHeading({ children, tone: 'ink'|'primary', align: 'center'|'left' })` (Bebas 42px uppercase); `HeroBand({ image, title, subtitle?, children? })` (420px photo band with overlay, used by every inner page); `Container({ width: 'wide'|'narrow' })` (1280 / 960); `navigation.ts` exporting `mainNav` (Buy, Sell[dropdown], Communities[dropdown], About[dropdown], Resources, Blog, Contact) and `footerNav`.

- [ ] **Step 1: Write failing e2e** (`e2e/shell.spec.ts`): desktop: header shows 7 nav items and a "Home Value" button; hovering "Sell" reveals "Home Valuation"; footer contains "Popular pages", the office address text "Northern Blvd", "Fair Housing Notice" link; Tab from page load focuses "Skip to content". Mobile: hamburger button visible, nav items hidden, clicking it shows the menu, Escape closes it, `scrollWidth <= 390`.

- [ ] **Step 2: Run to verify fail**: `npx playwright test e2e/shell.spec.ts`. Expected: FAIL.

- [ ] **Step 3: Implement** per `docs/research/model-site-design.md` (Header, Footer, Mobile). Header is `absolute` over the hero with a translucent dark bar on inner pages (prop `variant: 'transparent'|'solid'`). Dropdowns: `NavDropdown` with `aria-expanded`, open on hover and Enter, close on Escape and outside click. `MobileMenu`: full-screen panel, focus trap, body scroll lock. `PhoneBar`: fixed bottom bar on `< md` with Call, Text, Home Value. Footer: three columns, rule, legal row, Fair Housing link, MLS disclaimer from `getSite()`.

- [ ] **Step 4: Run to verify pass**: `npx playwright test e2e/shell.spec.ts`. Expected: PASS.

- [ ] **Step 5: Commit**: `git commit -am "feat: header, footer, mobile menu and UI primitives"`.

---

### Task 4: Home page

**Files:**
- Create: `src/app/page.tsx`, `src/components/home/Hero.tsx`, `src/components/home/HeroSearch.tsx` (client), `src/components/home/Intro.tsx`, `src/components/home/PartnerTiles.tsx`, `src/components/listings/ListingCard.tsx`, `src/components/listings/ListingGrid.tsx`, `src/components/listings/ListingTabs.tsx` (client), `src/components/listings/ListingEmptyState.tsx`, `src/components/home/CtaTiles.tsx`, `src/components/communities/CommunityTile.tsx`, `src/components/home/TeamCarousel.tsx` (client), `src/components/testimonials/ReviewCard.tsx`, `src/components/testimonials/ReviewCarousel.tsx` (client), `src/components/home/LatestPosts.tsx`, `src/components/home/ContactBand.tsx`, `src/components/ui/Carousel.tsx` (client, keyboard-accessible, buttons prev/next, no autoplay), `e2e/home.spec.ts`

**Interfaces:**
- Consumes: data getters (Task 2), primitives (Task 3).
- Produces: `ListingCard({ listing })`, `ListingGrid({ listings, emptyState })`, `ListingEmptyState({ idxUrl })`, `CommunityTile({ community })`, `ReviewCard({ testimonial })`, `Carousel({ items, perView: { base, md, lg }, ariaLabel })`.

- [ ] **Step 1: Write failing e2e** (`e2e/home.spec.ts`): h1 "Mirza Real Estate"; hero search input with placeholder "Search by city, neighborhood or zip code"; submitting "Manhasset" navigates to `/listings?q=Manhasset`; sections present by heading: "Home listings", "Explore our communities", "Meet the partners", "What our clients say", "From the blog", "Get in touch with us"; tabs "Featured listings" and "All listings" switch content; with `NEXT_PUBLIC_SHOW_STANDINS=false` the listings section shows "Search every MLS listing"; the three CTA tiles link to `/listings`, `/sell/home-valuation`, `/sell/why-list-with-us`; mobile: search bar is below the hero and `scrollWidth <= 390`.

- [ ] **Step 2: Run to verify fail**. Expected: FAIL.

- [ ] **Step 3: Implement** the sections in the model's order (design reference, Home 1 to 10). Partner tiles use Mirza's partner tools instead of builders: "Find your home's value", "Down payment assistance", "Mortgage pre-approval" (links from `getSite()`), same tile recipe. Team section shows the two partners as cards (no carousel needed for two; keep the `Carousel` for reviews and posts). Reviews section renders approved testimonials only; with none it renders the heading, one line, and a "Read our reviews" button.

- [ ] **Step 4: Run to verify pass**. Expected: PASS on desktop and mobile projects.

- [ ] **Step 5: Commit**: `git commit -am "feat: home page"`.

---

### Task 5: Buy, listings index, listing detail

**Files:**
- Create: `src/app/buy/page.tsx`, `src/app/listings/page.tsx`, `src/app/listings/[slug]/page.tsx`, `src/components/listings/ListingFilters.tsx` (client, URL-state), `src/components/listings/Gallery.tsx` (client), `src/components/listings/FactsRow.tsx`, `src/components/listings/MortgageCalculator.tsx` (client), `src/components/maps/MapFallback.tsx`, `src/components/forms/LeadForm.tsx` (client), `src/app/actions/leads.ts` (server action), `src/lib/leads.ts`, `src/lib/__tests__/leads.test.ts`, `src/lib/__tests__/mortgage.test.ts`, `src/lib/mortgage.ts`, `e2e/listings.spec.ts`

**Interfaces:**
- Produces: `submitLead(prev, formData): Promise<{ ok: true } | { ok: false, errors: Record<string,string> }>`; `validateLead(input): { ok, errors }` in `src/lib/leads.ts` (type, name, email, phone optional, message optional, honeypot `company` must be empty); `monthlyPayment({ price, downPercent, ratePercent, years, taxesYearly?, hoaMonthly? }): number` in `src/lib/mortgage.ts`; `MapFallback({ address })` renders the address and an "Open in Google Maps" link (spec 7.9 fallback).

- [ ] **Step 1: Write failing unit tests**: `validateLead` rejects missing name and bad email with field errors; rejects non-empty honeypot silently as `{ ok: true }` (bot gets a fake success); `monthlyPayment({ price: 500000, downPercent: 20, ratePercent: 6, years: 30 })` is within 1 of 2398.20.

- [ ] **Step 2: Run to verify fail**: `npx vitest run src/lib`. Expected: FAIL.

- [ ] **Step 3: Implement `leads.ts` and `mortgage.ts`**; `actions/leads.ts` calls `validateLead`, then `console.info('[lead]', payload)` (Plan 3 replaces with Payload create + email).

- [ ] **Step 4: Run to verify pass**. Expected: PASS.

- [ ] **Step 5: Write failing e2e** (`e2e/listings.spec.ts`): `/buy` has h1 "Buy a home on Long Island or in Queens", a "Search every MLS listing" link to the IDX URL, a buyer consultation form; `/listings` shows 6 cards, filter `?beds=4` reduces the count, `?q=Manhasset` filters by city; `/listings/<first slug>` shows the price, beds/baths/sqft, gallery, "Open in Google Maps" link, the mortgage calculator computes a value, and submitting the inquiry form with a valid email shows "Your inquiry is in"; mobile `scrollWidth <= 390`.

- [ ] **Step 6: Run to verify fail**, then **Step 7: Implement** the pages per design reference (listing cards as on the home page; detail: gallery, facts row, description, features, map fallback, calculator, agent card, inquiry form, similar listings, MLS disclaimer).

- [ ] **Step 8: Run to verify pass**. **Step 9: Commit**: `git commit -am "feat: buy page, listings index and listing detail"`.

---

### Task 6: Empty-state verification

**Files:**
- Create: `e2e/empty-state.spec.ts`
- Modify: `playwright.config.ts` (project `empty` that sets `NEXT_PUBLIC_SHOW_STANDINS=false` via a second `webServer` on port 3001)

- [ ] **Step 1: Write failing e2e**: with the `empty` project, `/`, `/buy`, `/listings`, `/communities/manhasset` each show "No listings on the site right now" and the "Search every MLS listing" link, and no `ListingCard` article.

- [ ] **Step 2: Run to verify fail** (missing project or copy), **Step 3: implement** the project and any missing empty-state wiring, **Step 4: run to verify pass**, **Step 5: commit** `"test: empty listings state across surfaces"`.

---

### Task 7: Sell, home valuation funnel, why list, seller guide

**Files:**
- Create: `src/app/sell/page.tsx`, `src/app/sell/home-valuation/page.tsx`, `src/app/sell/why-list-with-us/page.tsx`, `src/app/sell/seller-guide/page.tsx`, `src/components/forms/ValuationSteps.tsx` (client), `src/components/blocks/*` (RichText, Stats, Steps, Features, Faq, Cta, ImageText, DownloadList), `src/components/blocks/RenderBlocks.tsx`, `src/lib/valuation.ts`, `src/lib/__tests__/valuation.test.ts`, `e2e/sell.spec.ts`

**Interfaces:**
- Produces: `validateValuationStep(step: 1|2|3, data): { ok, errors }` (step 1: address, type, beds, baths; step 2: condition, timeline; step 3: name, email, phone); `RenderBlocks({ blocks })` for `pages.ts` content.

- [ ] **Step 1: Write failing unit tests** for `validateValuationStep` (each step's required fields, email format).
- [ ] **Step 2: Run to verify fail**. **Step 3: Implement**. **Step 4: Run to verify pass**.
- [ ] **Step 5: Write failing e2e** (`e2e/sell.spec.ts`): `/sell` h1 "Sell your home with the Mirza team"; `/sell/home-valuation` step 1 shows address, type, beds, baths; "Next" with empty address shows an error; filling steps 1 to 3 and submitting shows "We'll send your report within 24 hours" and an "instant online estimate" link; reloading on step 2 keeps the address; `/sell/why-list-with-us` renders "A complete marketing solution"; `/sell/seller-guide` renders "Five factors affecting the value of your property".
- [ ] **Step 6: Run to verify fail**, **Step 7: Implement** (why-list page follows the model's alternating split recipe with the green band; seller guide from `pages.ts` blocks; valuation page uses `HeroBand` + a white form card), **Step 8: Run to verify pass**, **Step 9: Commit** `"feat: sell pages and home valuation funnel"`.

---

### Task 8: Communities

**Files:**
- Create: `src/app/communities/page.tsx`, `src/app/communities/[slug]/page.tsx`, `src/components/communities/CommunityHighlights.tsx`, `e2e/communities.spec.ts`

- [ ] **Step 1: Write failing e2e**: `/communities` shows 6 tiles with names; `/communities/manhasset` shows the hero with "Manhasset", intro text, highlights list, "Open in Google Maps", a listings section (cards or empty state), and an inquiry form; `/communities/nope` is 404.
- [ ] **Step 2: Run to verify fail**, **Step 3: Implement** per design reference (Communities index and Community), **Step 4: Run to verify pass**, **Step 5: Commit** `"feat: communities index and detail"`.

---

### Task 9: About, team, bios, testimonials, consulting

**Files:**
- Create: `src/app/about/page.tsx`, `src/app/about/team/page.tsx`, `src/app/about/team/[slug]/page.tsx`, `src/app/about/testimonials/page.tsx`, `src/app/consulting/page.tsx`, `src/components/team/AgentHeroCard.tsx`, `src/components/team/TeamGrid.tsx`, `src/components/testimonials/ReviewFilters.tsx` (client, URL-state), `e2e/about.spec.ts`

- [ ] **Step 1: Write failing e2e**: `/about` h1 "About the Mirza team"; `/about/team` shows two cards with phone and email; `/about/team/nazneen-mirza` shows the dark hero card with four buttons (Write me a review, Call me, Email me, Home valuation), bio paragraphs, a listings section and a contact form; `/about/testimonials` shows "Ratings and reviews" and, with zero approved reviews, the line "Reviews are on the way" plus "Write a review" links; `/consulting` lists the four consulting services and a consultation form.
- [ ] **Step 2: Run to verify fail**, **Step 3: Implement**, **Step 4: Run to verify pass**, **Step 5: Commit** `"feat: about, team, testimonials and consulting pages"`.

---

### Task 10: Blog

**Files:**
- Create: `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx`, `src/app/blog/category/[category]/page.tsx`, `src/components/blog/PostCard.tsx`, `src/components/blog/PostBody.tsx`, `src/components/blog/PostNav.tsx`, `src/components/blog/SuggestedPosts.tsx`, `e2e/blog.spec.ts`

- [ ] **Step 1: Write failing e2e**: `/blog` shows "Most recent blogs", a 3-card carousel, the "Home buyer topics" and "Home seller topics" buttons, a grid of 3 cards; `/blog/category/buyer` shows only buyer posts; `/blog/<slug>` shows the title in the hero box, the date, body paragraphs in Open Sans (computed `font-family` contains "Open Sans"), newer/older navigation, "Back to blog home", suggested posts, and an end-of-post CTA linking to `/contact`; `/blog/nope` is 404.
- [ ] **Step 2: Run to verify fail**, **Step 3: Implement**, **Step 4: Run to verify pass**, **Step 5: Commit** `"feat: blog index, categories and posts"`.

---

### Task 11: Resources, vendors, contact, compliance, 404, sitemap

**Files:**
- Create: `src/app/resources/page.tsx`, `src/app/vendors/page.tsx`, `src/app/contact/page.tsx`, `src/app/privacy/page.tsx`, `src/app/fair-housing/page.tsx`, `src/app/standard-operating-procedures/page.tsx`, `src/app/accessibility/page.tsx`, `src/app/not-found.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/components/forms/ContactForm.tsx`, `src/lib/seo.ts`, `src/lib/__tests__/seo.test.ts`, `e2e/misc.spec.ts`, `public/resources/*.pdf` (the 8 forms from the zip)
- Modify: `next.config.ts` (redirects: `/properties.html` to `/buy`, `/consulting.html` to `/consulting`, `/single-post.html` to `/blog`)

**Interfaces:**
- Produces: `jsonLd.realEstateAgent(site)`, `jsonLd.listing(listing)`, `jsonLd.post(post)`, `jsonLd.breadcrumbs(items)` in `src/lib/seo.ts`.

- [ ] **Step 1: Write failing unit tests** for `seo.ts` (`@type` values and required fields) and failing e2e (`e2e/misc.spec.ts`): `/resources` lists 8 downloadable PDFs under Seller / Buyer / Compliance and 4 external tools; `/vendors` shows 23 category rows; `/contact` shows the address, phone, email, a form whose invalid submit shows an error under the email field and whose valid submit shows "Your message is in"; `/fair-housing` and `/standard-operating-procedures` render with a "to be confirmed by the brokerage" notice only in a `data-review="pending"` attribute (not visible text); `/listings/nope` returns 404 with the site's not-found page; `/properties.html` redirects to `/buy`; `/sitemap.xml` lists every static route and the mock slugs; the home page has a `script[type="application/ld+json"]` with `RealEstateAgent`.
- [ ] **Step 2: Run to verify fail**, **Step 3: Implement**, **Step 4: Run to verify pass**, **Step 5: Commit** `"feat: resources, vendors, contact, compliance pages, SEO"`.

---

### Task 12: Visual QA and handoff

**Files:**
- Create: `e2e/screenshots.spec.ts`, `docs/design/screenshots/*.png` (git-tracked, 1440 and 390 of every route), `docs/design/HANDOFF.md`

- [ ] **Step 1: Write the screenshot spec**: iterates every route, full-page screenshot at 1440 and 390 into `docs/design/screenshots/`, and asserts `scrollWidth <= viewport width` on each.
- [ ] **Step 2: Run it**: `npx playwright test e2e/screenshots.spec.ts`. Expected: PASS and 2 files per route.
- [ ] **Step 3: Read every screenshot** against `docs/research/model-site-design.md` and fix mismatches (section order, type sizes, spacing, colours). Re-run until clean.
- [ ] **Step 4: Run the full suites**: `npm test` and `npm run e2e`. Expected: all PASS. `npm run build` succeeds with no type errors.
- [ ] **Step 5: Write `docs/design/HANDOFF.md`**: route list, component inventory, data getters Plan 2 must back with Payload, forms and the server action to replace, stand-ins list pointer, open client questions.
- [ ] **Step 6: Commit** `"docs: design screenshots and handoff"`.
