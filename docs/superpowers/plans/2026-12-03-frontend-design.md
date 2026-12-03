# Mirza Real Estate v2: Frontend Design Implementation Plan (Plan 1 of 5)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce the approved visual design of the public site as a static, checked prototype in `design/` (home page plus five page templates), built with the `design-taste-frontend` skill, ready to be ported into Next.js components in Plan 3.

**Architecture:** A static multi-page prototype using the taste-skill kit (`system.css`, `system.js`, motion, moments, photos) copied into `design/assets`. Each page is a self-contained HTML file that passes the kit's checker, layout check, perf check and gate. A handoff document records the dealt tokens, components and section recipes so the Next.js port reproduces them exactly.

**Tech Stack:** Static HTML/CSS/JS, taste-skill kit (Node 22, headless Chrome), Google Fonts (Montserrat, Inter), free-license stand-in photography via `photos.mjs`.

**Spec:** `docs/superpowers/specs/2026-12-03-mirza-site-design.md` (sections 7.2, 7.3, 7.5 hero/empty states, 7.8 stand-ins, 7.9 maps fallback).

Other plans (written after this one ships): Plan 2 Payload foundation and content model; Plan 3 Next.js public site (port of this design, wired to Payload); Plan 4 dashboard and lead flow; Plan 5 content load, QA, launch.

Scope of this plan: the home page and five templates (listing detail, community, sell with valuation form, team bio, blog post). The remaining routes in spec 7.3 (listings index, communities index, blog index and category, testimonials, resources, vendors, contact, consulting, about, compliance pages) are grid or list pages assembled in Plan 3 from the cards, lists and forms this plan designs; the handoff names which component each uses.

## Global Constraints

- Kind: **service**, site-kind **other** (people hire the Mirza team to buy or sell a home). No shader effects, scenes, grounds or loops; photographs, flat colour, type, hero entrance, dealt moments, hover layer only.
- Brand colours go in through `start.mjs brand`: bg `#FFFFFF`, ink `#1A1A1A`, accent `#EBAA01`, surface `#FAF8F3`, muted (dark green band) `#143A1C`. Never violet.
- Type: Montserrat 700/800 uppercase display, Inter 400/500 body 17px (spec 7.2). Radius: `soft` per the deal, square corners on cards per spec (set `--radius-card: 0`) only if the kit allows it; otherwise the dealt `soft` stands and is noted in the handoff.
- House rule 9 applies to the prototype: contacts on `.example`, phone not in a real format, address "Northern Blvd, Manhasset". Real contact data is injected by the CMS in Plan 3.
- No invented reviews, stats or claims. Testimonial sections use a visibly marked "stand-in review" block that the checker accepts, or omit quotes and show the section frame with the "Read our reviews" action. Stats sections stay out until client sign-off (spec 7.10).
- Every stand-in photograph is listed in `design/STAND-INS.md` with its source and the frame it fills.
- Every page passes: `copy-lint` (no FAIL), `consistency.mjs` (no FAIL), `check.mjs` (no finding), `perf.mjs` (no FAIL row), `gate.mjs` last line `GATE: PASS` or `GATE: OPEN`.
- No edits to `design/assets/` kit files. Page CSS only where a reference allows it.
- Git: commit after every task. Initialise the repo in Task 1.

## Review Focus

1. Zero real listings at launch (spec 7.8): the home listings tabs and the listings template must show the designed empty state (MLS search card + contact CTA), not a blank grid. Test: Task 4 Step 6 and Task 6 Step 4 render the empty state and the checker finds no `empty-area`.
2. 390px phone: hero search input and the two hero actions stack full-width, the sticky call/text bar does not cover the footer or any form button. Test: Task 5 Step 2 `check.mjs` at 390x844 and gate walk at 320 report no `collide` or `tap-size`.
3. Long headline in the hero (a 90-character H1 set uppercase Montserrat) must not overflow at 768 or 390. Test: Task 4 Step 7 uses the real spec headline and `check.mjs` reports no `spill` or `off-viewport`.
4. Reduced motion: hero entrance and dealt moments rest and nothing stays hidden. Test: Task 5 Step 2 `consistency.mjs` ids `reduced-motion`, `hidden-content` pass.
5. Keyboard: skip link first, menu button states, every form field labelled, focus ring visible above the sticky header. Test: Task 5 Step 2 ids `skip-link`, `menu-toggle`, `field-label`, `focus-ring` pass on every page.

---

### Task 1: Repo, kit and gate

**Files:**
- Create: `.gitignore`, `design/assets/**` (copied kit), `design/.taste-skill/` (histories, chrome profiles), `design/index.html` (starter copy, untouched yet)

**Interfaces:**
- Produces: `design/` as the taste-skill project folder; every later `node <skill>/...` command runs from `design/`.

- [ ] **Step 1: Initialise git and ignore generated folders**

```bash
cd f:/project/mirzarsp && git init -b main
printf 'node_modules/\n.playwright-mcp/\ndesign/.taste-skill/chrome-*/\ndesign/shots/\n*.zip\n' > .gitignore
git add -A && git commit -m "chore: research, design spec, old-site mirror, frontend design plan"
```

Expected: one commit on `main`.

- [ ] **Step 2: Copy the kit and starter**

```bash
mkdir -p design && cp -r "C:/Users/fahad/.claude/skills/design-taste-frontend/assets" design/assets && cp design/assets/starter.html design/index.html
```

Expected: `design/assets/system.css` exists; `design/index.html` is the untouched starter.

- [ ] **Step 3: Arm the gate from `design/`**

```bash
cd design && node "C:/Users/fahad/.claude/skills/design-taste-frontend/scripts/gate.mjs" --start index.html --kind service --category "home buying and selling representation on Long Island and in Queens" --primary "Get your home value"
```

Expected: gate reports armed (`GATE: SETUP` or armed state), no error.

- [ ] **Step 4: Commit**

```bash
git add design .gitignore && git commit -m "chore(design): taste-skill kit and armed gate"
```

---

### Task 2: Fact sheet, voice card and all copy

**Files:**
- Create: `design/COPY.md` (fact sheet, voice card, every page's copy in section order), `design/names.json` (empty object; no coined name is needed, brand is the client's)

**Interfaces:**
- Consumes: spec 7.3 (routes and section lists), research notes (old-site copy, seller guide doc text), `references/copy.md`, `copy-voice.md`, `copy-registers.md`, `copy-moves.md`.
- Produces: `design/COPY.md` with one `## <page>` per page and one `### <section id>` per section; Tasks 4 and 6 paste from it verbatim.

- [ ] **Step 1: Read `copy.md`, `copy-voice.md`, `copy-registers.md`, `copy-moves.md`, `system.md`, `layout-v4.md`, `sections.md` in full** (skill requirement before the first page).

- [ ] **Step 2: Write the fact sheet at the top of `COPY.md`**

Facts only from the research: team of two partners (Mamun Mirza, Nazneen Mirza), Long Island and Queens, office on Northern Blvd in Manhasset, services (buying, selling, consulting, investment), tools offered (home value report, down-payment assistance, mortgage partner), seller-guide content (five value factors, pricing, condition, staging), consulting pillars. Brokerage line written as `[BROKERAGE]` until the client answers spec Q1. No stats.

- [ ] **Step 3: Write the voice card and pick a register** from `copy-registers.md`; record it on one line.

- [ ] **Step 4: Write the home copy** in section order (spec 7.3 `/` row): hero H1 naming the category and the buyer ("Buy or sell your home on Long Island and in Queens with the Mirza team"), one hard fact on the first screen (office in Manhasset, serving Nassau, Suffolk and Queens), search placeholder, two hero actions ("Search homes", "Get your home value"), intro, listings tabs headings and the empty-state copy ("No listings on the site right now. Search every MLS listing or ask us about off-market homes."), three CTA tiles, communities heading, partners heading, reviews heading with "Read our reviews", latest posts heading, get-in-touch band, footer columns and legal line placeholders.

- [ ] **Step 5: Write the five template pages' copy**: `listing.html` (listing detail), `community.html`, `sell.html` (seller landing with the 3-step valuation form), `team.html` (partner bio), `post.html` (blog post). Buttons as verb + object; nouns in every heading.

- [ ] **Step 6: Lint the draft**

```bash
cd design && node "C:/Users/fahad/.claude/skills/design-taste-frontend/scripts/copy-lint.mjs" COPY.md --kind service
```

Expected: no FAIL. Fix every FAIL; keep a WARN only with a written reason under it in `COPY.md`.

- [ ] **Step 7: Commit**

```bash
git add design/COPY.md design/names.json && git commit -m "design: fact sheet, voice card and page copy"
```

---

### Task 3: Deal and page plan

**Files:**
- Create: `design/PLAN.md` (kind, deal, section-by-section screen plan for all six pages), `design/.taste-skill/layout-history.json`, `design/.taste-skill/history.json`
- Modify: `design/index.html` (the `:root` block written by `start.mjs brand`, `<html>` attributes, metas, head block)

**Interfaces:**
- Produces: dealt ids (hero, pairing, moments, nav, footer, close, rhythm, buttons, mark) written on `PLAN.md` line 2 and in the `<body>` comment; Tasks 4 and 6 build exactly those.

- [ ] **Step 1: Deal the hero**

```bash
cd design && node "C:/Users/fahad/.claude/skills/design-taste-frontend/assets/layout/deal.mjs" --type service --has photo --history .taste-skill/layout-history.json
```

Expected: one hero id printed. Record it.

- [ ] **Step 2: Deal the pairing, then write the brand tokens**

```bash
node "C:/Users/fahad/.claude/skills/design-taste-frontend/scripts/start.mjs" deal --page service --trade "real estate" --history .taste-skill/history.json
node "C:/Users/fahad/.claude/skills/design-taste-frontend/scripts/start.mjs" brand --page service --bg "#FFFFFF" --ink "#1A1A1A" --accent "#EBAA01" --surface "#FAF8F3" --muted "#143A1C" --type <first pairing id> --radius soft
```

Expected: a `:root` block printed. Paste it unchanged into `design/index.html`. If the first pairing is not a Montserrat/Inter-class pairing, take it anyway (the skill's rule) and note on PLAN.md line 2 that the spec's Montserrat/Inter is a client preference to revisit; take the next pairing only if the first fails `hero-lines`.

- [ ] **Step 3: Deal the moments and the structural parts**

```bash
node "C:/Users/fahad/.claude/skills/design-taste-frontend/scripts/moments.mjs" pick --page service --count 2 --fits section,statement --photo --history .taste-skill/history.json
node -e "for(const l of process.argv.slice(1)){const o=l.split('|');console.log(o[Math.floor(Math.random()*o.length)])}" "nav-mega|nav-split|nav-centre" "footer-visit|footer-dark|footer-columns" "close-type|close-photo" "surface-pairs|dark-band|space" "solid|tonal|block|arrow" "wordmark|initial|arc|ring|stack|dots"
```

Expected: two moment ids and six part ids. Record all on PLAN.md line 2. Mark: the client has a real logo (`old-site/images/logo-image.png`), so the dealt mark is ignored and the logo is used; say so on line 2.

- [ ] **Step 4: Write `PLAN.md`**: line 1 `service`; line 2 the deal plus one sentence on why gold/green fits a real-estate team; then one line per section for `index.html` (id, one idea, its picture and kind, screens 1 or 2, which section holds each moment and why), then the same for the five templates (each template is 3 to 5 sections).

- [ ] **Step 5: Pick the photographs**

```bash
node "C:/Users/fahad/.claude/skills/design-taste-frontend/scripts/photos.mjs" search "long island colonial house exterior" --count 6
```

Run one search per needed frame (hero, 6 community tiles, 3 listing cards, seller-landing hero, community hero, team context, blog cover). Save results under `design/assets/photos/` as the script does. Use the client's own photos from `old-site/images/` for the two partners and the logo. List every stand-in frame in `design/STAND-INS.md` with source URL.

- [ ] **Step 6: Commit**

```bash
git add design && git commit -m "design: deal, page plan, photographs"
```

---

### Task 4: Build `index.html` (home)

**Files:**
- Modify: `design/index.html`
- Create: `design/share.jpg` (hero tile from `shoot.mjs`), `design/assets/icons/**` (from `icons.mjs scan`)

**Interfaces:**
- Consumes: `COPY.md` home section, `PLAN.md` deal, hero markup from `assets/layout/hero-<id>.html`, recipes in `sections-library.md`, moment markup from `assets/moments/_demo/in-page-service.html`.
- Produces: the section ids and classes the Next.js port mirrors: `hero`, `intro`, `listings`, `ctas`, `communities`, `partners`, `reviews`, `posts`, `contact-band`, plus the dealt close and footer.

- [ ] **Step 1: Set the shell**: `<html lang="en" data-type="service" data-radius="soft" data-buttons="<dealt>" data-motion>`, metas `page-type=service`, `site-kind=other`, head block (title "Mirza Real Estate | Long Island and Queens", description, og tags, theme-color `#143A1C`), nav class from the deal, skip link and `m-enter` line kept.

- [ ] **Step 2: Paste the hero section only** from `hero-<id>.html` with `data-enter`, replace every word and picture from `COPY.md` and `PLAN.md`; the search input plus two actions ("Search homes", "Get your home value"); the hard fact line.

- [ ] **Step 3: Build sections in `PLAN.md` order** as `main > section > .wrap` with h2 first and `--h` set: intro (1 screen), listings tabs with the empty state as the default visible state and three stand-in listing cards in the second tab marked `data-standin` (2 screens), three CTA tiles (1), communities six photo tiles with dark gradient and uppercase label (2), partners two cards with the client's own photos (1), reviews frame with "Read our reviews" and no invented quotes (1), latest posts three cards (1), contact band (1), dealt close and footer.

- [ ] **Step 4: Mount the two dealt moments** exactly as `moments.md` says, each in its own section named in `PLAN.md`.

- [ ] **Step 5: Add the phone action bar** (call, text, home value) per `sections.md` and the sticky header per `system.md`.

- [ ] **Step 6: Verify the empty state renders by default**: open at 1440 with `shoot.mjs` and confirm the listings section shows the MLS search card and contact CTA, not the stand-in cards.

```bash
cd design && node "C:/Users/fahad/.claude/skills/design-taste-frontend/scripts/shoot.mjs" --url index.html --w 1440 --out shots/1440.png --profile .taste-skill/chrome-shoot
```

Expected: PNG written; listings section shows the empty-state card.

- [ ] **Step 7: Icons, credits, share tile**

```bash
node "C:/Users/fahad/.claude/skills/design-taste-frontend/scripts/icons.mjs" scan index.html --out assets/icons --colour
node "C:/Users/fahad/.claude/skills/design-taste-frontend/scripts/photos.mjs" credits index.html
```

Paste the one credit line into the footer. Copy the hero tile from `shoot.mjs` as `share.jpg`.

- [ ] **Step 8: Commit**

```bash
git add design && git commit -m "design: home page"
```

---

### Task 5: Check, fix and gate the home page

**Files:**
- Modify: `design/index.html`
- Create: `design/shots/**`, `design/.taste-skill/waivers.json` (only if a FAIL is judged false)

- [ ] **Step 1: Copy lint**

```bash
cd design && node "C:/Users/fahad/.claude/skills/design-taste-frontend/scripts/copy-lint.mjs" index.html --kind service
```

Expected: no FAIL.

- [ ] **Step 2: Consistency, layout, perf** (one at a time, foreground, 10-minute timeout each)

```bash
node "C:/Users/fahad/.claude/skills/design-taste-frontend/scripts/consistency.mjs" index.html --widths 1440,1024,820,768,390 --rhythm-widths 1440,820,768,390 --profile .taste-skill/chrome-check --page service --category "home buying and selling representation on Long Island and in Queens" --primary "Get your home value"
node "C:/Users/fahad/.claude/skills/design-taste-frontend/assets/layout/check.mjs" --url index.html --profile .taste-skill/chrome-check --sizes 1440x900,1024x768,820x1180,768x1024,390x844 --shots shots/layout
node "C:/Users/fahad/.claude/skills/design-taste-frontend/scripts/perf.mjs" index.html --profile .taste-skill/chrome-check
```

Expected: no FAIL and no `check.mjs` finding. Fix each; in fix rounds use `consistency.mjs --quick --widths 1440,390`.

- [ ] **Step 3: Shoot every width and read the screenshots** against the skill checklist (1440, 1024, 820x1180, 768x1024, 390).

- [ ] **Step 4: Gate**

```bash
node "C:/Users/fahad/.claude/skills/design-taste-frontend/scripts/gate.mjs" index.html
```

Expected: last line `GATE: PASS` or `GATE: OPEN`. Three rounds at most.

- [ ] **Step 5: Commit**

```bash
git add design && git commit -m "design: home page passes checker, layout, perf and gate"
```

---

### Task 6: The five page templates

**Files:**
- Create: `design/listing.html`, `design/community.html`, `design/sell.html`, `design/team.html`, `design/post.html`

**Interfaces:**
- Consumes: the home page's shell, nav, footer, close and tokens (copied verbatim), `COPY.md` per page, `PLAN.md` per page.
- Produces: section ids the port mirrors: listing (`gallery`, `facts`, `description`, `map`, `agent`, `inquiry`, `similar`), community (`hero`, `intro`, `highlights`, `map`, `listings`, `inquiry`), sell (`hero`, `why`, `process`, `valuation` 3-step form, `guide`), team (`hero`, `bio`, `listings`, `contact`), post (`hero`, `body`, `cta`, `suggested`).

- [ ] **Step 1: Build `listing.html`** from the home shell: gallery with one big stand-in photo and four small, facts row (price, beds, baths, sqft, type, status), description, map block as the static address fallback (spec 7.9: address text plus "Open in Google Maps" link, no live map in the prototype), agent card (client photo), inquiry form as the starter's `booking-form` with fields name, email, phone, message, similar listings three cards, MLS disclaimer line in the footer.

- [ ] **Step 2: Build `community.html`**: photo hero, intro, highlights list, map fallback block, listings section showing the empty state by default, inquiry form.

- [ ] **Step 3: Build `sell.html`**: hero with "Get your home value" as the one action, why-list-with-us three pillars from the seller guide, process steps (five value factors), the valuation form as a 3-step `booking-form` (step 1 address and property basics, step 2 condition and timeline, step 3 contact) with visible step labels and one submit, seller-guide link.

- [ ] **Step 4: Build `team.html` and `post.html`**: team bio with the client's photo, title line, license placeholder `[LICENSE]`, call/email/home-value actions, bio paragraphs from the seller guide's "I will help you by" promise, listings empty state, contact form; post with cover, meta line, body with the three old blog teasers expanded only as headings and lead lines from `COPY.md`, end-of-post CTA, three suggested posts.

- [ ] **Step 5: Lint, check, shoot and gate each page** with the Task 5 commands, `index.html` replaced by each file; run `gate.mjs <file>` for each.

Expected per page: no FAIL, no finding, `GATE: PASS` or `GATE: OPEN`.

- [ ] **Step 6: Commit**

```bash
git add design && git commit -m "design: listing, community, sell, team and post templates"
```

---

### Task 7: Design handoff for the Next.js port

**Files:**
- Create: `design/HANDOFF.md`, `docs/stand-ins.md` (moved copy of `design/STAND-INS.md` for the client checklist in spec 7.8)

- [ ] **Step 1: Write `HANDOFF.md`**: the final `:root` token block; the dealt ids; the fonts and their weights; per page the section ids, their `--h` screens, which component each maps to in Plan 3 (`Hero`, `SearchBar`, `ListingCard`, `ListingEmptyState`, `CtaTile`, `CommunityTile`, `PartnerCard`, `ReviewFrame`, `PostCard`, `ContactBand`, `PhoneBar`, `MapFallback`, `LeadForm`, `ValuationSteps`), the motion attributes to carry (`data-enter`, hover layer, the two moments), the kit files to copy to `public/assets`, and the gate commands to run against the Next.js export.

- [ ] **Step 2: Report** per the skill's section 7 (gate line, waivers, deal, voice card, checker and perf results, assumed facts, stand-ins, client slots) at the end of `HANDOFF.md`.

- [ ] **Step 3: Commit**

```bash
git add design/HANDOFF.md docs/stand-ins.md && git commit -m "design: handoff for the Next.js port"
```
