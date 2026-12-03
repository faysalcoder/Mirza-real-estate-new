# Model site design reference (shannonmccarthyteam.com, measured 2026-12-03)

Measured with Playwright at 1440px. Screenshots in `.playwright-mcp/pages/` (git-ignored). The Mirza site reproduces this structure with its own content; the accent colours change (see spec 7.2).

## Tokens

| Token | Model value | Mirza value |
|---|---|---|
| Display/UI font | Bebas Neue (`BebasNeue-Regular`), used for headings, nav, buttons, labels, intro paragraphs and card text | Bebas Neue (Google Fonts) |
| Body font | Open Sans (declared on body; used in form inputs and the search box) | Open Sans, used for form inputs, long article bodies, bios |
| Accent (buttons, price bars, badges, icon discs, "Contact us" band) | `#3E5D71` steel blue (`rgb(62,93,113)`), darker `#325B72` | primary `#143A1C` green; accent `#EBAA01` gold |
| Section heading colour on light | black `#000` (most), steel blue on "Home Listings", "Explore our neighborhoods", "Meet our team" | black; green where the model used blue |
| Page background | white, and a light paper-texture grey (`#F2F4F5`, `#FAFBFD`) on alternate sections | white and `#F3F4F2` flat |
| Footer | `#1F1F1F` background, white text | same |
| Dark band ("Let's find a time to chat") | steel blue `#3E5D71`, white 42px heading | green `#143A1C` |
| Nav text | 14.4px Bebas uppercase, letter-spacing 2px, white | same |
| H1 (hero) | 48px Bebas 700-ish, white, centered | same |
| H2 (section) | 42px Bebas, line-height 63px, centered, uppercase | same |
| Sub-headline in hero | 25px Bebas uppercase white | same |
| CTA tile headings | 26px Bebas | same |
| Intro paragraph | 25px Bebas, line-height 45px, centered, `#2C2C2C` | same |
| Buttons | Bebas 20px, padding 10px 15px, square corners, filled accent + white text; on photos: white 1px outline, transparent | green fill white text; outline white on photos; gold hover |
| Cards | white, square corners, soft shadow `0 2px 8px rgba(0,0,0,.12)` | same |
| Container | about 1280px max; content column 960px on inner pages | same |

## Header

- Fixed/absolute over the hero, transparent at top on the home page; on inner pages a translucent dark bar (`rgba(0,0,0,.5)`) over the page's hero image. Height about 95px.
- Left: logo (white version) with a thin vertical divider and the brokerage logo (eXp) beside it. Right: nav words uppercase Bebas 14.4px tracked 2px, 7 items, dropdown chevrons on Sell / Preferred Builders / Communities / About. Inner pages add a white outlined pill "HOME" button at the far right.
- Mobile (390px): logo left, hamburger right; full-screen menu.

## Home page, section by section (1440px)

1. **Hero** (full viewport height, about 860px): full-bleed photo (video on the live site) with dark 35% overlay. Centered: H1 team name (48px), sub-headline (25px, uppercase, white), then a search bar 830px wide x 52px: white input with Georgia-style placeholder "Start your search by City, Neighborhood or Zip Code" and a square accent button with a magnifier icon.
2. **Intro** (light grey paper band, padding 70px): one centered paragraph, 25px Bebas uppercase, with the team name and area name in bold black.
3. **Partners** ("Exclusive representatives of these fine new construction communities"): H2, a partner logo (black, 350px wide), then three photo tiles. Two tiles side by side full-bleed (each 50vw x 690px) and a third centered (960 x 650) below, each with a dark overlay, white uppercase title 42px, one line of copy 14px, and a white outline button "Click here to learn more".
4. **Home Listings** (paper band): H2 in blue (42px), tabs "Featured Listings | All Listings" (Bebas 20px, active underlined/black, divider line between), then a 3-column grid of listing cards (300px wide, 24px gap, container 960px): image area 220px with left/right chevrons, status badge top-left (accent fill, white Bebas 13px: "ACTIVE / OPEN 12/05 SAT 1PM" or "FEATURED"), a map-pin icon, address lines centered (Bebas 15px), beds/baths/sqft row with icons, full-width accent price bar (Bebas 24px white), "Listed N days ago", "Listing courtesy of ...". Two rows of three. Below: accent button "See more properties in Featured Listings".
5. **Three CTA tiles** over a full-bleed kitchen photo band (height about 600px): three white translucent cards (360 x 420, gap 12px) each with an accent circle icon (120px) overlapping the top, heading 26px Bebas in blue, one line of copy 14px Bebas, and a full-width accent button at the bottom ("Search homes now", "Find out how", "Read more about us").
6. **Explore our neighborhoods** (paper band): H2 in blue, then a grid of photo tiles 3 across (480 x 220 photo + 50px white label strip with the name in Bebas 16px, soft shadow, 12px gap). 20 tiles; the last row of 2 is centered.
7. **Meet our team** (light grey band): H2 in blue, a horizontal carousel with left/right chevrons showing 3 to 4 cards: portrait 300 x 300 (4:5 crop), name Bebas 22px, role Bebas 14px, phone, two accent buttons stacked ("Learn more about X", "Write a review for X"). "View all agents" link below.
8. **What our clients say**: H2, a carousel of review cards (white, 3 across): client name, stars, 4 criteria labels with stars, truncated quote in Bebas 14px, "Read full reviews on Zillow" link. "View all reviews" accent button.
9. **Get in touch** band: full-bleed photo with "GET IN TOUCH WITH US" 42px white, one line "Call us today for a scheduled consultation to sell or a private showing.", accent button "Contact Us".
10. **Footer** (`#1F1F1F`, padding 110px top): three columns on a 1120px container: logo + copyright line; "Popular pages" list (Bebas 14px, 46px row spacing); address block (team name, address, phone, email), "Map view" with a static map image 200 x 130. Below a 1px white rule: "Privacy policy and terms & conditions" centered, "Fair Housing Notice" underlined, the MLS logo and a 5-line MLS disclaimer in 11px Bebas.

## Inner page templates

- **Hero band** (every inner page): full-bleed photo 420px tall with dark overlay, white centered H1 42px (sometimes with a dark translucent title box as on blog posts).
- **Why list with us**: hero photo, accent full-width title band (42px white), paper section "Did you know?" with two white stat cards (icon, number in blue 16px, label), a centered paragraph; then alternating 50/50 photo + text splits (text block: H2 26px, paragraph 12px Bebas, three icon bullets); one split on the accent background with white text; then the accent band "Let's find a time to chat" + white band with a "Contact us" button.
- **Community**: hero photo + white uppercase line; "Market trends in X" H2 blue, three stat tiles (accent icon square 80px + number/label), a line chart with 4 tab buttons, explanation text; H2 community name; long intro in blue 20px Bebas; "Most recent homes for sale" listings embed; "Back to communities" accent button.
- **Communities index**: hero with "Welcome to our premier communities", H2 "More communities" blue, 3-column photo tiles 300 x 200 with the name in a dark label box centered on the photo.
- **Team index**: hero "Meet our team" + intro line; 3-column grid of 240 x 280 portraits, name Bebas 16px, phone and email in blue 11px.
- **Agent bio**: hero photo with a dark card (980 x 310) containing portrait 240 x 240, name 26px white, role, phone, email, licensing, four accent buttons (Write me a review, Call me, Email me, Home valuation); a white card "Begin your search below" (search embed); bio paragraphs in Bebas 13px grey; a reviews carousel block (portrait, "Listed and sold a home" 24px blue in sans, stars, rating, criteria, quote, reviewer name, Zillow mark); listings tabs; footer.
- **Testimonials**: hero, H2 "Ratings & reviews" with a short underline rule, agent-name filter chips (grey boxes, Bebas 12px), review blocks as on the bio page, "Write me a review!" accent button after each agent group.
- **Blog index**: H2 "Most recent blogs", a 3-card carousel (card 290 wide: image 200px, title 18px blue, category + date 10px, excerpt 11px, full-width accent "Read more" bar); two wide accent buttons "Home BUYER topics" / "Home SELLER topics"; 4-column grid of post cards (image 290 x 180, title 16px blue, category, date).
- **Blog post**: hero with title in a translucent dark box; date in blue 12px; body in Bebas 12px blue (Mirza: Open Sans 17px ink); rule; "Newer post / Older post" image cards with title overlays; "Back to blog home" / "Back to top" dark buttons; "Suggested blogs" 3-column image cards.
- **Contact**: H1 "Contact X" blue 42px; name/address/phone/email lines in blue 20px with bold labels; form (first/last name, email, phone with mask, subject, message) with Bebas labels, light grey inputs, consent paragraph, accent "Submit" button; map 830 x 400.
- **Vendors**: two-column rows separated by 1px rules: category H2 blue 36px on the left, vendors on the right (name link in blue 12px, phone, email).
- **Home valuation** (Ylopo page): white, sans-serif, hero "Get your free home analysis!" with address + unit inputs and "Let's get your report" button beside a phone mock; alternating phone-mock feature rows; "Our team understands your unique situation" three icons; closing form. Mirza keeps this as a 3-step form inside the site's own template (hero band + form card).
- **Search** (Ylopo page): sans-serif, grey-blue band with "Finding your dream home starts here", search input. Mirza's `/buy` and `/listings` use the site's own template.

## Mobile (390px)

- Header 95px with hamburger; hero photo full height, H1 32px, sub 22px, the search bar below the hero on a white band.
- Intro 25px Bebas centered. Partner tiles stacked full width 340px tall. Listing cards stacked. CTA tiles stacked. Neighborhood tiles stacked (full width 220px photo). Team carousel one card wide. Footer stacked and centered.
