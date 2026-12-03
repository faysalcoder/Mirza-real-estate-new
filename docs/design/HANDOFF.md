# Front-end handoff (Plan 1 → Plans 2 to 4)

State on 2026-12-03, branch `design/frontend`. The public site is fully built in Next.js 16 on typed mock data, replicating shannonmccarthyteam.com's structure with Mirza's content and a green (`#143A1C`) and gold (`#EBAA01`) palette. This note is for whoever builds the CMS (Plan 2), the leads workflow (Plan 3) and the launch (Plan 4).

Screenshots of every route at 1440 and 390 px are in `docs/design/screenshots/` (`<route>-<width>.png`, `/` is `home`, `/` in paths becomes `--`). Regenerate them with `npm run e2e:shots` (that also checks no route overflows horizontally); plain `npm run e2e` leaves them alone.

## 1. Routes

| Route | Template | Data |
|---|---|---|
| `/` | Hero + search, intro, tool tiles, listings tabs, CTA tiles, communities, partners, reviews, latest posts, contact band | `getSite`, `getListings`, `getCommunities`, `getTeam`, `getTestimonials`, `getPosts` |
| `/buy` | Hero band with search, featured listings, MLS search card, buyer consultation form, DPA and mortgage cards, buyer FAQ | `getSite`, `getListings` |
| `/listings` | Hero band, URL-state filters (`q`, `beds`, `baths`, `type`, `minPrice`, `maxPrice`, `status`) inside `<Suspense>`, grid or empty state | `getListings(query)` |
| `/listings/[slug]` | Gallery, facts, description, features, map fallback, mortgage calculator, agent card, inquiry form, similar homes, MLS disclaimer | `getListing`, `getListings`, `getTeamMember` |
| `/sell` | Hero band, why-list summary, process steps, valuation CTA, seller consultation form | `getSite` (copy inline in the page) |
| `/sell/home-valuation` | Hero band + 3-step form card (sessionStorage between steps) | — |
| `/sell/why-list-with-us`, `/sell/seller-guide`, `/about` | Page built from blocks (`PageFromBlocks`) | `getPage(slug)` |
| `/communities`, `/communities/[slug]` | Tile index; community hero, intro, highlights, map fallback, listings, form | `getCommunities`, `getCommunity`, `getListings({ communitySlug })` |
| `/about/team`, `/about/team/[slug]` | Team grid; agent hero card, search card, bio, reviews (when approved), listings, contact form | `getTeam`, `getTeamMember`, `getListings({ agentSlug })`, `getTestimonials` |
| `/about/testimonials` | Ratings and reviews with agent filter (URL state), empty state | `getTestimonials` |
| `/consulting` | Four services + consultation form | — |
| `/blog`, `/blog/category/[category]`, `/blog/[slug]` | Carousel + topic buttons + grid; category grid; post with newer/older, suggested, CTA | `getPosts`, `getPost`, `getTeamMember` |
| `/resources`, `/vendors` | Forms library (8 PDFs in `public/resources/`) and tools; vendor directory (23 categories) | `getResources`, `getVendors` |
| `/contact` | Office details, hours, contact form, map fallback | `getSite` |
| `/privacy`, `/fair-housing`, `/standard-operating-procedures`, `/accessibility`, `/credits` | `LegalPage` (hero band + text column). Fair housing and SOP carry `data-review="pending"` on `<main>` until the brokerage signs off | static; credits read `public/images/stand-ins/credits.json` at build |
| `not-found` | Site 404 (unknown slugs on every dynamic route) | — |
| `/sitemap.xml`, `/robots.txt` | Static routes plus every slug | getters |

Old URLs redirect in `next.config.ts`: `/properties.html` → `/buy`, `/consulting.html` → `/consulting`, `/single-post.html` → `/blog`.

## 2. Components

- `layout/`: `Header` (variants `transparent` on the home hero, `solid` translucent bar over inner heroes, `opaque` for pages with no hero photo: contact, listing detail, 404), `NavDropdown`, `MobileMenu` (focus trap), `PhoneBar` (mobile Call/Text/Home value), `Footer`.
- `ui/`: `Button` (`primary`, `accent`, `dark`, `outline`, `outline-dark`, `ghost`), `Container` (`wide` 1280, `narrow` 960, `tight`), `SectionHeading` (42/63 Bebas), `HeroBand` (420 px photo band), `Carousel` (keyboard, no autoplay), `LegalPage`, `SocialIcons`.
- `home/`: `Hero`, `HeroSearch` (also used on `/buy` and agent pages), `Intro`, `PartnerTiles`, `CtaTiles`, `ContactBand`.
- `listings/`: `ListingCard`, `ListingGrid` (centres a short last row; empty state when zero), `ListingEmptyState`, `ListingTabs`, `ListingFilters`, `Gallery`, `FactsRow`, `MortgageCalculator`.
- `communities/CommunityTile`, `team/` (`TeamGrid`, `PartnerCard`, `AgentHeroCard`), `testimonials/` (`ReviewCard`, `ReviewsSection`), `blog/` (`PostCard`, `PostGrid`), `maps/MapFallback`.
- `blocks/`: `RenderBlocks` renders `richText`, `stats`, `steps`, `features`, `faq`, `cta`, `imageText`, `downloadList`; `PageFromBlocks` puts trailing `cta` blocks last so a page always ends on its contact band. These are the block types Plan 2's Pages collection must offer (spec 7.4 names a few more: Testimonials, Listings, Team and Lead Form embeds).
- `forms/`: `LeadForm` (configurable fields, honeypot `company`, keeps values after a failed submit), `ValuationSteps` (errors linked to fields, focus moves to the first invalid field and to each new step), `TurnstileSlot` (an empty `[data-turnstile-slot]` inside both forms where Plan 3 mounts the widget).

Design recipes that visual QA pinned are tested in `e2e/design.spec.ts`; change them there first if the design changes on purpose.

## 3. Data getters Plan 2 backs with Payload

All live in `src/data/index.ts`, are already `async`, and every caller awaits them. Plan 2 replaces their bodies with Payload Local API queries and keeps the signatures and return types (`src/data/types.ts` mirrors spec 7.4):

| Getter | Payload source | Notes |
|---|---|---|
| `getSite()` | Site Settings global | `brokerage`, license line, IDX/valuation/mortgage/DPA URLs, MLS disclaimer, hours, social |
| `getListings(query: ListingQuery)` | Listings (published only) | filters: `featured`, `status`, `communitySlug`, `agentSlug`, `q` (city/zip/street/title), `beds`, `baths`, `type`, `minPrice`, `maxPrice`, `limit`; newest first. `includeStandIns`/`showStandIns()` disappear: stand-ins become drafts (spec 7.8) |
| `getListing(slug)` | Listings | `null` → 404 |
| `getCommunities()`, `getCommunity(slug)` | Communities | |
| `getTeam()`, `getTeamMember(slug)` | Team Members (active, by `order`) | |
| `getTestimonials({ approved, agentSlug? })` | Testimonials | only `approved` render |
| `getPosts({ category?, limit? })`, `getPost(slug)` | Posts (published) | newest first |
| `getVendors()` | Vendors grouped by category | 23 categories in alphabetical order, empty groups kept |
| `getResources()` | Resources (public) | file → Media URL or external URL |
| `getPage(slug)` | Pages | blocks as above |

`src/data/navigation.ts` (main nav, footer popular pages) becomes the Navigation global; the home page copy in `src/app/page.tsx` becomes the Homepage global.

Pages are statically prerendered with Cache Components; once data comes from Payload, publish hooks must revalidate the affected routes (tags or paths) or edits will not show.

`slugExists(kind, slug)` backs `src/proxy.ts`, which answers unknown `/listings/*`, `/communities/*`, `/blog/*`, `/blog/category/*` and `/about/team/*` slugs with a real 404 before rendering (under Cache Components the shell would otherwise stream a 200 before `notFound()` runs). Plan 2 must keep it cheap: a slug-only query or a cached slug index, never a full document fetch. `e2e/status.spec.ts` checks it against a production server.

## 4. Forms and the server action

Every public form posts to `submitLead` in `src/app/actions/leads.ts`, which validates with `validateLead` (`src/lib/leads.ts`) and today only logs (`console.info('[lead]', …)`). The honeypot returns a fake success to bots.

| Form | Where | Lead `type` |
|---|---|---|
| Contact | `/contact`, agent pages, community pages | `contact` |
| Listing inquiry | `/listings/[slug]` | `listing-inquiry` |
| Buyer consultation | `/buy` | `buyer-consult` |
| Seller consultation | `/sell` | `seller-consult` |
| Consulting | `/consulting` | `consulting` |
| Home valuation (3 steps) | `/sell/home-valuation` | `valuation` (`validateValuationStep` in `src/lib/valuation.ts`) |

Hidden fields carry `sourcePage`, `listingSlug`, `communitySlug`, `agentSlug`; extras are `extra.*`. Plan 3 replaces the `console.info` with a Payload `leads` create, Resend notification and auto-reply, Turnstile verification (mount the widget in `TurnstileSlot`, used by `LeadForm` and `ValuationSteps`) and rate limiting.

## 5. Stand-ins

Six sample listings (`isStandIn: true`, labelled "Sample"), the community and band photos, and the hero are free-licence stand-ins from Wikimedia Commons, listed in `docs/stand-ins.md` with credits in `public/images/stand-ins/credits.json` (shown on `/credits`). Team photos are the client's own. Sample listings show in `next dev` and tests and are hidden in any production build unless `NEXT_PUBLIC_SHOW_STANDINS=true` (spec 7.8: never published; see `.env.example`). `NEXT_PUBLIC_SHOW_STANDINS=false` hides them anywhere; `npm run e2e:empty` proves every listings surface then shows its designed empty state.

## 6. Known gaps (deliberate for now)

- Maps render as `MapFallback` (address + "Open in Google Maps") until a Google Maps key exists (spec 7.9, Plan 3).
- No market-trend charts or stats on community and why-list pages: spec 7.10 keeps numbers off until the client confirms them.
- Reviews show the empty state until approved testimonials exist.
- Contact form uses a single Name field (the model has first and last); Leads stores one `name`.
- Buttons are 18 px Bebas (model 20 px); mobile header is 72 px (model 95 px). Left as is, recorded in the Plan 1 ledger.

## 7. Open client questions (spec section 10)

1. Brokerage: eXp Realty or VORO Inc.; logo and legal line (`src/data/site.ts` TODO).
2. Public name: Mirza Real Estate, Mirza Real Estate Advisors or Team Mirza.
3. License numbers and titles for Nazneen and Mamun (`src/data/team.ts` TODOs).
4. Which claims may be published (client counts, rankings).
5. Hero and team photography or video.
6. Lead notification emails and dashboard users.
7. Launch communities and listings.
8. Existing Zillow/Google reviews to import.
9. Email and DNS hosting for mirzarealestate.com.
10. Account ownership and the Vercel Pro and Google Maps costs.
11. Launch date and whether a staged launch is acceptable.
