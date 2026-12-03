# Mirza Real Estate: research notes (2026-12-03)

## 1. Current site (www.mirzarealestate.com) - mirrored to `old-site/`

- Static HTML template ("royarch" theme): Bootstrap 3, jQuery, Revolution Slider, Owl carousel. No CMS.
- Pages: `index.html`, `properties.html`, `consulting.html`, `single-post.html` (lorem-ipsum template page, never finished).
- Brand: logo gold `#EBAA01`, dark green `#143A1C` / `#0A3713`, dark greys `#2E2E2E`/`#3D3D3D`, Montserrat (headings) + Rubik (body).
- Forms post to `contact.php` (server-side, could not be copied). Fields: name, email, phone, "How can we help?" (Buying / Selling / Consulting / Investment / General).
- Content captured:
  - Hero carousel: "Search Properties", "Real Estate Consulting", "Find Out The Value of Your Home", "Down Payment Assistance".
  - Partners: Mamun Mirza, Nazneen Mirza (photos in `old-site/images/`).
  - Blog teasers (3): "Why Property Buyers Need an Expert", "Why Buying a Home Makes More Sense Than Renting Today", "5 Reasons Millennials Are Buying Homes" (teaser text only, no full posts exist).
  - Consulting page: Buyer & Seller Strategy, Market Analysis & Pricing Guidance, Investment & ROI Planning, Negotiation & Offer Review.
  - Contact: 1129 Northern Blvd, Manhasset, NY 11030; +1 516 373 8609; mirza@mirzarealestate.com; Instagram/Facebook @mirzarealestateadvisors.
- External tools it links to (all third-party, all leave the site):
  - IDX search: nazneen.searchhomesinlongisland.com
  - Home value: nazneen.searchhomesinlongisland.com/seller/homeestimate/GetFreeHomeAppraisal
  - Down Payment Assistance: workforce-resource.com/dpr/pmt/OneKey/NAZNEEN_MIRZA
  - American Heroes Homes and Lending: ahhlusa.com/mirzarea/
  - Mortgage: crosscountrymortgage.com/Mamun-Mirza/
- Weak points: template leftovers (dummy blog post, "Business / 9 hours ago"), broken 404 assets, no listings on-site, no team bios, no testimonials, no communities, no guides, every CTA sends visitors away, nothing editable without touching HTML.

## 2. Model site (www.shannonmccarthyteam.com)

- Stack: Squarespace (pages, blog, team cards) + Ylopo (IDX search subdomain, home-valuation subdomain, Zillow review feed, per-agent subdomains). Brokerage eXp Realty. Global MLS feed.
- Design: Bebas Neue everywhere (condensed uppercase), white sections, light-grey team band, black footer, steel-blue accent on headings/buttons, full-bleed photo hero with a centered search bar, 3-column card grids, square corners.
- Nav: Buy | Sell (Home Valuation, Why List With Us) | Preferred Builders | Explore Our Communities (20) | About (Team, Testimonials, Contact) | Vendors | Blog.
- Homepage order: hero + search -> intro paragraph -> 3 builder-partner cards -> Featured/All listings tabs -> 3 CTA tiles (Search / Home Worth / Why List) -> 20 neighborhood tiles -> Meet Our Team (4) -> client reviews carousel -> "Get in touch" CTA -> footer (popular pages, address, phone, email, map, privacy, fair housing notice, MLS disclaimer).
- Content model: Communities (20 pages: intro copy + listings embed), Team (20 bios: name, title, phone, email, license, review/call/email/valuation buttons, paragraphs, own listings), Testimonials (~64 Zillow reviews, 5-star, criteria labels), Blog (Buyer / Seller / Homeowner categories, 2-3 posts/month, suggested posts), Vendors directory (23 categories), Why List With Us (marketing stats + 3 pillars), builder landing pages.
- Lead capture: search registration, home-valuation funnel (address -> value slider -> report), contact form, per-agent contact form, "write me a review".
- Gaps worth not copying: dead privacy link, leaked admin note, inconsistent phones, no stats block, no buyer/seller guide pages, no mortgage calculator.

## 3. Files in the project folder

- `httpswww.canva.comdesignDAGt5kjSFSs.txt`: reference links only (two Canva decks: "eXp Explained USA-EN 2026", "eXp Luxury Division"; life.exprealty.com; GoDaddy venture dashboard; empirebuilders.pro/resources; reisnyc.com; the agent's eXp valuation page). Client-provided references, not site content.
- WhatsApp zip (11 files):
  - 3 Word docs with usable content: "A guide to sell your home" (full seller guide + "It's all about you" promise + 5 value factors + staging + intake questions + About Us stats: Long Island & Queens expertise, 500+ clients, top 1% team on Long Island); "Ask questions / Build trust" (seller intake question list); "Offer submission" (Team Mirza offer-authorization form, Mamun Mirza, eXp Realty, pre-approval verified by Cross Country Mortgage).
  - 8 PDFs: NY/eXp compliance forms (Agency Disclosure, Housing Anti-Discrimination, Property Condition Disclosure, Lead Paint, Wiring Fraud Advisory, Waiver of Inspections, Exclusive Right to Sell, eXp Listing Addendum). These become a "Seller/Buyer Resources & Forms" download library.
- Inconsistency to resolve with the client: seller guide says "VORO Inc.", offer form and references say "eXp Realty"; logo says "Real Estate Advisors"; site says "Mirza Real Estate"; "Team Mirza" also appears.

## 4. Other references

- reisnyc.com (eXp, NYC): Sell menu = Home Valuation + Cash Offer + Home Sale Calculator; Buy menu = borough/neighborhood search pages + Mortgage & Affordability calculators; saved-search alerts; visible Fair Housing notice.
- life.exprealty.com: eXp editorial site, agent-facing. Not relevant to consumers.
- empirebuilders.pro/resources: agent-recruiting resources (Wix). Not relevant to consumers.
- nazneenmirza.exprealty.com and nazneen.searchhomesinlongisland.com: behind Cloudflare, could not be read by automation. Need screenshots from the client if we want to mirror the valuation flow exactly.
