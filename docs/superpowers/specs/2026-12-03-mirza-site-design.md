# Mirza Real Estate v2: design

Date: 2026-12-03. Status: draft for approval.
Research behind this doc: `docs/research/2026-12-03-site-analysis.md`. Old site mirror: `old-site/`.

## 1. Intent and why

Rebuild mirzarealestate.com as a lead-generating real-estate team site modelled on shannonmccarthyteam.com, in Mirza's own brand, with an admin dashboard so the client (Nazneen and Mamun Mirza, Long Island and Queens, NY) can run the whole site themselves: listings, communities, team, reviews, blog, vendors, downloadable forms, page copy, and every lead that comes in.

The current site is a static HTML template. Every primary call to action sends the visitor to a third-party domain, nothing is editable without a developer, the blog is a lorem-ipsum template page, and there are no team bios, reviews, communities or guides. The Shannon McCarthy site shows the shape the client wants: search-first hero, on-site listings, community pages, team, Zillow reviews, home-valuation funnel, blog, vendor directory, and strong "sell with us" content.

## 2. Goals

1. Public site with the Shannon McCarthy structure and operations, restyled in the Mirza brand (gold `#EBAA01`, dark green `#143A1C`, near-black, Montserrat headings). Not a clone of its look.
2. Every lead captured on-site (contact, home valuation, buyer or seller consultation, listing inquiry, consulting request, newsletter) lands in the dashboard inbox and triggers an email.
3. Dashboard manages all content without code: listings, communities, team members, testimonials, blog posts, vendors, resources/forms, flexible pages, site settings, navigation, leads.
4. Real content on day one, migrated from the old site and the client's Word docs (seller guide, why list with us, seller intake questions, offer-submission process, NY forms library).
5. Fast, SEO-complete, mobile-first, accessible, and compliant with New York real-estate web requirements (Fair Housing notice, Standardized Operating Procedures, brokerage identification, MLS/IDX disclaimers where listings are shown).

## 3. Non-goals (this phase)

- Live MLS/IDX feed rendered on-site. Listings are entered manually in the dashboard. Full MLS search links out to the client's existing IDX site (searchhomesinlongisland.com).
- Visitor accounts, saved searches, email alerts, or registration gates.
- CRM, drip campaigns, SMS, or Zillow/Google review API sync. Reviews are entered manually (CSV import is a nice-to-have).
- Per-agent subdomains, client portal, transaction management, e-signature, payments.
- Multi-language.
- Native mobile app.

## 4. Anti-goals (would make this a failure even if it works)

- Looks like a template or like an AI-generated site. One design system, real photography, no stock-looking filler.
- Primary CTAs that dump visitors on another domain. External tools (IDX, mortgage, down-payment assistance) are secondary links, never the only path.
- Placeholder or lorem-ipsum content anywhere on launch.
- Unverifiable claims published without client sign-off ("#1 team", "top 1%", "500+ clients" need the client's written confirmation).
- A dashboard the client cannot understand in a 30-minute handover.

## 5. Constraints

- Brokerage branding must be correct and consistent. The documents disagree (seller guide: VORO Inc.; offer form and references: eXp Realty; logo: "Mirza Real Estate Advisors"). Open question for the client (section 10).
- New York: Fair Housing Notice link in the footer, Standardized Operating Procedures page, licensee names and license numbers, brokerage name on every page.
- Hosting: Vercel Pro (Hobby prohibits commercial use), Neon Postgres, Vercel Blob, Resend, Cloudflare Turnstile, Google Maps Platform, GA4. All but Vercel Pro fit free tiers at launch. Domain stays at GoDaddy; DNS repointed. Account ownership, email hosting and launch date: see section 10.
- Client-provided assets only: two partner photos, logo, 3 banner photos, 4 carousel images in `old-site/`. New hero photography or video is needed from the client; the build uses licensed stand-in photography until then and flags every stand-in.
- The client's existing IDX site and eXp site are behind Cloudflare, so their query-string formats could not be inspected. Hero search works against on-site listings and offers a "Search all MLS listings" link.

## 6. Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| Next.js + Payload CMS 3 + Postgres | Best public-site performance and SEO, dashboard generated from content schema with media, drafts, roles built in; Node hosting (Vercel) rather than cPanel | Chosen |
| Laravel + Filament | Equally fast dashboard, runs on any PHP host; older front-end model, two mental models (Blade + Filament) | Rejected: client has no cPanel dependency, and the public-site quality bar is higher with approach 1 |
| Next.js + hosted headless CMS (Sanity/Strapi) | Quickest editing UI; leads and operations would live outside the CMS, recurring vendor cost | Rejected: fails the "manage all operations in one dashboard" goal |

Listings source was decided earlier: manual listings in the dashboard plus a link to the existing IDX site. A live MLS feed is a documented phase-2 upgrade.

## 7. The design

### 7.1 Stack (my calls)

> **Superseded 2026-12-03 (user decision):** the database is MySQL and the dashboard is built inside the Next.js app, not Payload CMS (Payload has no MySQL adapter). See `2026-12-03-mirza-admin-design.md` for the stack, content storage (7.4) and dashboard (7.5); the rest of this spec still holds.

- Next.js 15 (App Router, TypeScript, React Server Components), Tailwind CSS v4, Payload CMS 3 mounted in the same app under `/admin`.
- Postgres via `@payloadcms/db-postgres` (Neon). Media via `@payloadcms/storage-vercel-blob`. Email via `@payloadcms/email-resend`.
- Spam protection: Cloudflare Turnstile on every public form, honeypot field, rate limiting on form actions.
- Analytics: GA4 measurement ID stored in Site Settings, loaded only when set. Cookie notice with analytics opt-out.
- Testing: Vitest for utilities and server actions, Playwright for the critical flows (each lead form, admin login, listing publish shows on site).
- Repo: single app at the project root. `old-site/` and `docs/` stay in the repo. Deployed from `main` to Vercel.

### 7.2 Brand and visual system (client decision, 2026-12-03)

The design replicates shannonmccarthyteam.com: the same page structure, section order, layout, spacing, typography style and component shapes, with Mirza's content in place of theirs. Only the accent colours change.

- Palette: white page, black footer and dark bands as on the model; accent swapped from the model's steel blue to Mirza gold `#EBAA01` (buttons, heading accents, rules) with deep green `#143A1C` for the dark band and secondary accents; ink `#1A1A1A`.
- Type: Bebas Neue (the model's face, free on Google Fonts) for headings, nav, buttons and labels, uppercase as on the model; a plain sans (Open Sans, as the model's body declaration) for running text.
- Layout: exactly the model's: full-bleed photo hero with centered title and search bar, centered uppercase section headings, 3-up card grids, listings tabs, 3 CTA tiles, neighborhood photo-tile grid, team cards, reviews carousel, "get in touch" band, dark footer with popular pages, address block and compliance lines. Square corners.
- Imagery: full-bleed photo hero, real team portraits, listing photos, community photos with label overlays.
- Motion: the model's level: hover states, carousel, tabs. No scroll animations beyond what the model does.
- The model's code, images and copy are never copied; the structure is rebuilt from screenshots and measurements (`docs/research/model-site-design.md`).

### 7.3 Public site map

Header nav (desktop): Buy | Sell | Communities | About | Resources | Blog | Contact, plus phone number and a gold "Home Value" button.

| Route | Purpose | Source |
|---|---|---|
| `/` | Hero + search, intro, Featured/All listings tabs, 3 CTA tiles (Search, Home Worth, Why List), community tiles, meet the partners, reviews carousel, latest posts, get-in-touch band, footer | Homepage global + collections |
| `/buy` | Buyer landing: search bar, featured listings, "Search all MLS listings" (IDX link), buyer consultation form, down-payment assistance and mortgage partner cards, buyer FAQ | Page + Listings |
| `/listings` | All on-site listings with filters (status, type, beds, baths, price, community), grid/list, map pins | Listings |
| `/listings/[slug]` | Gallery, price, facts, description, features, map, mortgage calculator, agent card, inquiry form, similar listings, MLS disclaimer | Listings |
| `/sell` | Seller landing: why list with us summary, process steps, valuation CTA, seller guide link, seller consultation form | Page |
| `/sell/home-valuation` | 3-step funnel: address and property basics, condition and timeline, contact details. Creates a Lead (type valuation), emails client, thank-you shows next steps and link to instant online estimate | Lead |
| `/sell/why-list-with-us` | Marketing plan, service promise ("It's all about you"), stats (after sign-off), reviews | Page (blocks) |
| `/sell/seller-guide` | Content from "A guide to sell your home": 5 value factors, pricing, condition, staging, intake questions | Page (blocks) |
| `/communities` | Index of communities | Communities |
| `/communities/[slug]` | Hero, intro, highlights, map, listings in that community, lead form | Communities + Listings |
| `/about` | Team story, partners, service area, brokerage | Page |
| `/about/team`, `/about/team/[slug]` | Partner cards and bios: name, title, license, phone, email, photo, bio, social, own listings, review link, contact form | Team Members |
| `/about/testimonials` | All reviews, filter by agent and source, "write a review" links | Testimonials |
| `/consulting` | Keeps the old site's consulting offer: strategy, market analysis, investment, negotiation; consultation form | Page |
| `/resources` | Downloadable forms library grouped by Seller / Buyer / Compliance (the 8 PDFs), calculators (mortgage, affordability), external tools (IDX, mortgage partner, DPA, American Heroes) | Resources |
| `/vendors` | Vendor directory by category | Vendors |
| `/blog`, `/blog/[slug]`, `/blog/category/[cat]` | Categories Buyer, Seller, Homeowner, Market; suggested posts; CTA at end of post | Posts |
| `/contact` | Office details, map, hours, contact form, social | Site Settings + Lead |
| `/privacy`, `/fair-housing`, `/standard-operating-procedures`, `/accessibility` | Compliance pages | Pages |
| `/admin` | Payload dashboard | |

Redirects from old URLs: `properties.html` to `/buy`, `consulting.html` to `/consulting`, `single-post.html` to `/blog`.

### 7.4 Content model (Payload collections and globals)

Collections:
- **Users**: email, name, role (admin, editor). Admin manages users and settings; editor manages content and leads.
- **Media**: images and PDFs, required alt text, focal point, auto image sizes.
- **Listings**: title, slug, status (coming soon, active, under contract, sold), price, address fields, lat/lng, type (single family, multi family, condo, co-op, townhouse, land, commercial, rental), beds, baths, sqft, lot size, year built, taxes, HOA, description (rich text), features (list), gallery, video URL, virtual tour URL, MLS number, external listing URL, community (relation), agents (relation), featured flag, sold date and sold price, SEO fields. Draft/publish.
- **Communities**: name, slug, hero image, tagline, intro (rich text), highlights (list), gallery, lat/lng and zoom, nearby notes (schools, transit, dining as free blocks), featured flag, SEO. Draft/publish.
- **Team Members**: name, slug, title, license number, phone, email, photo, short bio, full bio (rich text), languages, social links, review URL, order, active flag.
- **Testimonials**: client name, quote, rating 1-5, source (Zillow, Google, Facebook, Direct), source URL, service type (bought, sold, bought and sold, consulted), agent (relation), date, featured flag, approved flag.
- **Posts**: title, slug, category, cover image, excerpt, body (rich text with images and embeds), author (relation to Team Members), published date, tags, SEO. Draft/publish with preview.
- **Vendors**: name, category (select, seeded with the 23 model categories), phone, email, website, address, notes, active flag.
- **Resources**: title, description, category (Seller, Buyer, Compliance, Tools), file (Media) or external URL, order, public flag.
- **Pages**: title, slug, hero (variant, heading, sub, media), layout blocks: Rich Text, Stats Row, CTA Tiles, Image + Text, Feature List, Steps/Process, FAQ, Testimonials Embed, Listings Embed, Team Embed, Lead Form Embed, Download List. Draft/publish with preview.
- **Leads**: type (contact, valuation, buyer consult, seller consult, listing inquiry, consulting, newsletter), name, email, phone, message, preferred contact method, property fields (address, type, beds, baths, condition, timeline, estimated value) for valuation, listing (relation), source page URL, UTM fields, Turnstile verified, status (new, contacted, qualified, appointment set, closed won, closed lost, archived), assigned to (Team Member), internal notes (rich text), activity log (append-only notes with timestamps). Submission data read-only. Export to CSV.

Globals:
- **Site Settings**: brand name, legal name, brokerage name and logo, license statement, address, phone, SMS number, email, hours, social links, IDX search URL, instant valuation URL, mortgage partner URL, DPA URL, American Heroes URL, GA4 ID, default SEO, Fair Housing notice link, MLS disclaimer text, lead notification recipients.
- **Homepage**: hero heading, sub, media, search placeholder, intro paragraph, CTA tiles, section toggles and order, featured communities, featured team members.
- **Navigation**: header menu, footer columns, footer legal links.

### 7.5 Dashboard experience

- Landing view after login: Overview with new-leads count, leads this week, active listings, published posts, recent leads table with quick status change, and shortcuts (Add listing, Add post, Add testimonial).
- Leads: list filtered by status and type, detail with all submitted data, status dropdown, assignment, notes, email reply link. New-lead badge in the sidebar.
- Everything else is standard Payload CRUD with drafts, preview, and image uploads. Field labels and help text written for a non-technical user.
- Roles: admin (all), editor (content and leads, no users or settings).

### 7.6 Lead flow

1. Visitor submits a form (server action). Turnstile token verified, rate limit checked, honeypot checked.
2. Lead document created with source page, UTM, and referrer.
3. Email to notification recipients (Resend) with all fields and a dashboard link; auto-reply to the visitor with the team's contact details and the promised next step.
4. Thank-you state on the page. Valuation thank-you adds "we'll send your report within 24 hours" and the instant-estimate link.

### 7.7 SEO, performance, compliance

- Per-page metadata, Open Graph images, canonical URLs, `sitemap.xml`, `robots.txt`, JSON-LD (RealEstateAgent, Organization, Residence/Offer for listings, BlogPosting, BreadcrumbList).
- Images through Next image optimisation; Core Web Vitals targets: LCP under 2.5s on mobile, CLS under 0.1.
- Accessibility: semantic landmarks, keyboard-navigable menus and carousels, contrast AA, alt text required on media upload.
- Footer on every page: brokerage name, office address, license line, Fair Housing Notice link, SOP link, privacy, accessibility, MLS disclaimer when listings are shown.

### 7.8 Content migration and seed

- Seed script creates: Site Settings and Navigation; Team Members (Mamun, Nazneen, photos from `old-site/images/`); Pages (Why List With Us, Seller Guide, Consulting, About, compliance pages) from the Word docs and old site copy; Resources (8 PDFs); Vendor categories; Blog with the 3 old teasers expanded into full posts; 3 to 6 sample listings; 6 communities for Long Island and Queens (Manhasset, Great Neck, Garden City, Jamaica Estates, Bayside, Floral Park).
- Sample listings are seeded as **drafts only** and never published. Fake listings on a licensed brokerage site would be misleading advertising in NY. Every listings surface (homepage tabs, `/listings`, community listings, hero search zero results) gets a designed empty state that offers the "Search all MLS listings" IDX card and a contact CTA, so the site launches cleanly with zero or few real listings.
- Communities are real places, so they publish at launch with builder-written intro copy and free-license stand-in photography, tagged "stand-in image" for replacement.
- Stand-in photography (hero, communities, sample listings) comes from free-license sources (Unsplash, Pexels) and is listed in a `docs/stand-ins.md` checklist for the client to replace. Real photography or video of the team and the area is strongly recommended before launch.

### 7.9 Maps and addresses

- Provider: Google Maps Platform (Maps JavaScript API, Places Autocomplete, Geocoding) on the client's Google account with billing enabled; the monthly free credit covers a site this size. Key stored in env, restricted by domain.
- Dashboard: Listings and Communities have an address field with Places Autocomplete; lat/lng are filled automatically on save (server-side geocode) and remain editable. The client never types coordinates.
- Valuation funnel step 1 uses Places Autocomplete for the property address.
- If no key is configured, maps render as a static address block with a "Open in Google Maps" link, so nothing breaks.

### 7.10 Content authorship

- The builder drafts all net-new copy (community intros, buyer FAQ, expanded blog posts, page copy, privacy, accessibility) for client sign-off in phase 4. Each page carries a review status in the dashboard until approved.
- The NY Standardized Operating Procedures page and the Fair Housing notice are brokerage legal content. The builder provides the NY Department of State template pre-filled with the brokerage name; the three SOP disclosures and the final text must be confirmed by the client and their brokerage before publish. This is a launch gate.
- Stats and superlatives stay out of published pages until the client confirms them in writing.

## 8. What is decided vs left to the builder

Decided above: stack, hosting, brand system, site map, content model, dashboard scope, lead flow, compliance footprint, seed content.

Left to the builder: exact component library and file structure, block implementations, calculator formulas, image size presets, test fixture data, copy polish, animation details, the precise filter set on `/listings`, how the hero search parses "city or zip".

## 9. Phases

1. Foundation: repo, Payload config with all collections, auth, media, email, seed script, deployment pipeline.
2. Design system and public pages, in this order: home, listings, sell + valuation funnel, communities, team, testimonials, blog, resources, vendors, contact, compliance.
3. Dashboard polish: overview view, leads workflow, labels and help text, roles.
4. Content load, QA (forms, mobile, Lighthouse, accessibility), DNS cutover, handover guide.

Phase-2 candidates (not in scope): live MLS feed (IDX Broker, SimplyRETS, or OneKey RESO), review sync, CRM webhook, newsletter provider, agent subdomains.

## 10. Open questions for the client

1. Brokerage: eXp Realty or VORO Inc.? Which logo and legal line go in the footer? Do eXp branding rules apply?
2. Public name: "Mirza Real Estate", "Mirza Real Estate Advisors", or "Team Mirza"?
3. License numbers for Nazneen and Mamun, and each one's title (Associate Broker, Salesperson).
4. Which claims may be published: "500+ clients", "top 1% on Long Island", "team sales production"?
5. Hero media: do they have video or photography, or should we license stand-ins for launch?
6. Which email address(es) receive leads, and does anyone else need dashboard access?
7. Initial list of communities they want pages for, and any listings to load at launch.
8. Existing Zillow/Google reviews to import (links or screenshots).
9. Email and DNS: where is mirza@mirzarealestate.com hosted (GoDaddy Workspace, Microsoft 365, Google Workspace), and who has GoDaddy DNS access? Needed so the cutover does not break mail and so Resend can verify the domain (SPF/DKIM).
10. Accounts and cost: are Vercel Pro (about 20 USD/month) and a billing-enabled Google account for Maps acceptable, and should the accounts (Vercel, Neon, Resend, Google, GitHub) be created in the client's name from day one or in the developer's and transferred?
11. Launch date, and whether a staged launch is acceptable (site live with core pages and compliance first, blog and communities filled over the following weeks).
