# PROJECT-REBUILD-trustedroofrepairs.md

Live project log for the rebuild of **trustedroofrepairs.uk**, following
`MASTER-REBUILD-TEMPLATE.md`. Claude Code should append a short update to the
bottom of this file after each stage (§10 prompts) is completed and reviewed.

---

## 0. Discovery — filled in

**Business basics**
- Business name: **Trusted Roof Repairs**
- Trade category: Roofing — small-job specialist (gutter cleaning, slipped/broken
  tile repair, small leak repair, chimney/flashing repair, general roof health
  checks). Positioned deliberately against "big companies" who won't take small jobs.
- Founding date: **TODO — real date needed from client before Prompt 3.** Do not
  invent a "years established" figure.
- Phone: **+44 7486 534 895** (updated — old number was 07467 062511, superseded;
  also used for WhatsApp)
- Email: **TODO — not present on current site, needed for Web3Forms notifications**
- Physical base: Colne, Lancashire, BB8 — **exact address/postcode TODO**
- Service radius: currently implied as Pendle borough; **client has confirmed
  expanding to Pendle + neighbouring Craven towns** (see Geography section below)

**Domain & existing web presence**
- **Client decision: treat as a NEW BUILD**, not a same-domain SEO-preserving
  migration, even though the domain (trustedroofrepairs.uk) stays the same and a
  live site already exists. This means:
  - No obligation to 1:1 map old URLs → new URLs with 301s (§7's migration-redirect
    requirement is relaxed — but see note below).
  - No existing GSC property history to protect, but a **domain-level GSC property
    should still be verified fresh** post-launch (§12D, "new build" branch).
  - Because the domain is genuinely already live and indexed, it's still good
    practice to keep the same page slugs where sensible (`/gutters`, `/broken-tiles`,
    `/roof-leaks`, `/chimney-repairs`) so any organic traffic/backlinks that already
    exist aren't wasted — this is a courtesy, not a hard SEO requirement here.
- Domain registrar / DNS host: **TODO**
- Existing GSC property: **TODO — check if one exists even though we're not treating
  this as a preservation migration; if one exists, verifying is still worth doing.**
- Canonical URL preference: **non-www** (`https://trustedroofrepairs.uk`) — matches
  the current live site's canonical tag.

**Existing brand assets**
- **Logo: CONFIRMED — none exists.** Claude Code searched the full source tree
  (`*logo*`, `*favicon*`, `*icon*`, `*.svg`, `*.ico`) — zero hits. The brand mark in
  `site-header.html` is a Font Awesome glyph (`fa-house-chimney-crack`) in a blue
  circle, rendered from the CDN at runtime, not an owned asset. There's also no
  favicon anywhere (no `rel="icon"` tag on any page), and the `Organization`
  JSON-LD schema in `prepare-site.js:52` currently sets `logo` to
  `photo-roof-ridge-tiles.jpg` — a jobsite photo, not a mark, which is invalid for
  Google's rich-results logo requirement and needs fixing regardless of the
  rebuild.
  - **Consequence: Prompt 2 now needs a real logo designed**, not reused (§3 of the
    template — "if no existing brand assets exist" branch applies here for the
    logo specifically, even though the colour palette is real and should still be
    kept).
- Colours extracted from the live site (source of truth for new design tokens):
  - Primary blue: `#1e3a8a` (theme-color meta tag, `blue-900`/`blue-800` range)
  - Action blue: `blue-600` (~`#2563eb`) — used on primary CTA buttons
  - WhatsApp/success green: `green-500`/`green-600`
  - Background: `#f8fafc` (slate-50), body text `#1e293b` (slate-800)
  - Accent icons vary by service card: green (gutters), orange (tiles), blue
    (leaks), red (chimney), purple (health checks) — a useful pattern to preserve
    conceptually (colour-coded service icons) even if the palette shifts
- Font: **Lexend** (Google Fonts) — clean, legible, good for a trust-driven trade
  site; keep unless frontend-design skill finds a stronger fit
- Tagline/voice: "We Do The Small Roof Jobs That Big Companies Won't" — friendly,
  plain-English, anti-corporate, "no job too small." This voice should carry through
  the rebuild; it's a genuine differentiator, not filler. Secondary tagline under
  the logo: **"Colne's Specialist for Small Roof Repairs"** (confirmed via
  screenshot of the live rendered header, not visible in the raw HTML upload).
- Full nav (confirmed via screenshot, later finalized in Prompt 3 — see Stage 3 log
  entry below): Services, Areas Covered, Gallery, Reviews,
  **FAQ**, About, Contact — FAQ wasn't in the original file review, add it as its
  own page or section, not just per-service FAQ blocks.
- Top announcement bar above the header: phone + WhatsApp, always visible — worth
  keeping as a persistent conversion element in the rebuild.
- **Hero photo (workman in blue hard hat, arms crossed) — provenance unconfirmed.**
  Could be a real photo of the business's own tradesperson, or a stock/generated
  image. Per §5's honesty rule, Claude Code should check `reference/` for the image
  manifest/source before treating this as a real trust-signal photo to migrate
  as-is — if it's stock, it should be swapped for a real jobsite/team photo where
  possible, or flagged as an open TODO rather than assumed genuine.

**Services (real, from current site — confirm no others exist before Prompt 4)**
1. Gutter Cleaning & Repairs (`/gutters`)
2. Slipped & Broken Tile Repairs (`/broken-tiles`)
3. Small Roof Leak Repairs (`/roof-leaks`)
4. Chimney & Flashing Repairs (`/chimney-repairs`)
5. General Roof Health Checks (currently folded into `/services` overview rather
   than its own page — keep as an overview/CTA item, not necessarily a 5th full
   service page, unless client wants it standalone)

**Reviews / social proof**
- **Client has confirmed the 3 homepage testimonials (Dave T./Colne, Sarah
  M./Trawden, John P./Foulridge) are PLACEHOLDER, not real reviews.**
- Per §11 (non-negotiable): these must not be carried into the rebuild as-is. Open
  TODO: source real reviews from Google Business Profile/Facebook before launch. In
  the meantime, build the Reviews section to pull from a single `data/reviews.ts`
  file so swapping placeholder → real is a one-file edit, and mark it clearly in
  `CLAUDE.md` as an outstanding pre-launch blocker.

**Geography for local SEO — corrected, then deliberately expanded**
- The brief originally referenced the *full* West Yorkshire civil parishes list.
  **That was incorrect** — Colne and every town currently mentioned on the site
  (Nelson, Barrowford, Trawden, Foulridge) sit in the **Borough of Pendle,
  Lancashire**, not West Yorkshire, and most of West Yorkshire (Leeds, Wakefield,
  Kirklees, Calderdale) is well beyond a realistic small-jobs radius.
- **Client has since asked to deliberately include the West Yorkshire border strip
  as well** — the Bradford Metropolitan District's western edge (Keighley, Haworth,
  Oxenhope, Silsden area) sits only 10–15 miles from Colne, just across the
  Lancashire/Yorkshire boundary, and is a genuine expansion target, not a repeat of
  the original mix-up. **Confirmed final geography: Pendle (Lancashire) + Craven
  (North Yorkshire) + western Bradford district border towns (West Yorkshire).**
- Pendle is entirely parished (18 parishes). Two of Pendle's own towns —
  Barnoldswick and Earby — were historically West Riding of Yorkshire and
  transferred into Lancashire in 1974, so there's a genuine Lancashire/Yorkshire
  border character to this whole area worth reflecting in copy generally.
- **Updated tiering (draft — confirm/adjust with client before Prompt 5 is run,
  distances approximate straight-line from Colne):**

  | Tier | Towns/parishes | Approx. distance |
  |---|---|---|
  | 1 (0–5 mi) | Colne, Nelson, Barrowford, Trawden Forest, Laneshaw Bridge, Foulridge | 0–5 miles |
  | 2 (5–12 mi) | Brierfield, Earby, Barnoldswick, Kelbrook and Sough, Salterforth, Blacko, Higham-with-West Close Booth, Goldshaw Booth, Barley-with-Wheatley Booth, Skipton (N. Yorks), Haworth, Cross Roads and Stanbury (W. Yorks), Oxenhope (W. Yorks) | 5–12 miles |
  | 3 (12–20 mi) | Reedley Hallows, Roughlee Booth, Old Laund Booth, Bracewell and Brogden, Newchurch-in-Pendle, Gargrave (N. Yorks), Cross Hills/Glusburn (N. Yorks), Keighley (W. Yorks), Silsden (W. Yorks), Steeton with Eastburn (W. Yorks), Cullingworth (W. Yorks) | 12–20 miles |

  This is a small-jobs roofer, so distances stay realistic — no 20+ mile callouts
  for a gutter clean. Keighley itself is a genuinely large town (pop. ~56,000) so
  it's worth a proper Tier 3 page even at the edge of range, given the search
  volume it likely carries. **Flag this table for client sign-off before Prompt 5.**
- Real per-town landmark/district detail for the `getLocalIntro()` copy must be
  genuinely researched per town (not invented) — this is Claude Code work during
  Prompt 5, sourced from real local knowledge (Wikipedia, council sites), not
  filler text repeated with the town name swapped in.

**No-CMS assumption:** carried forward — content doesn't change often enough to
justify a CMS at this business's size. Flag as a bolt-on option later if the client
wants to self-edit content.

**Additional findings from Claude Code's Prompt 1 reconnaissance (folder is
`/home/richard-miller/dev/website-projects/trustedroofrepairs-uk/`, with the live
site's source in its `reference/` subfolder — the project root itself is otherwise
clean, holding only the two planning docs, so the Next.js scaffold goes directly
into the root, `reference/` stays untouched as read-only source material):**

- **Header/footer are build-generated, not hand-authored.** `scripts/prepare-site.js`
  (~1,000 lines) generates `site-header.html`/`site-footer.html` plus every location
  page, every blog post, the chimney service page, `sitemap.xml`, and `robots.txt`,
  then rewrites every hand-written HTML file in place (canonical tags, robots meta,
  OG images, breadcrumb schema, an "SEO hub" link section). `menu-loader.js` just
  fetches those two generated partials client-side into `#site-header`/`#site-footer`
  — meaning **the header and footer are currently invisible to any crawler that
  doesn't execute JS.** Good independent justification for the rebuild.
- `menu.html` is a stale, excluded, noindexed orphan (mismatched nav, wraps the
  company name in an `<h1>`) — ignore it, not part of the real site.
- **Real GA4 property**: `G-WYY6T9CCRT` in `analytics-config.js`. The existing
  `analytics.js` has genuinely useful event tracking (call/WhatsApp/email clicks,
  form submits, 50%/90% scroll depth, a `generate_lead` event on the thank-you
  page) — **port this logic into the rebuild rather than rewriting from scratch.**
- **Contact form is currently Netlify Forms** (`data-netlify="true"`, honeypot,
  posts to `/thank-you.html`), not the Web3Forms the template plan assumed. This is
  a real swap, not a like-for-like migration — and the `generate_lead` GA4
  conversion event is tied to the thank-you page existing, so the new Web3Forms
  flow needs an equivalent success-state page/event, not just a success message.
- **URL structure differs from the original plan**: live site uses `.html`
  extensions and `/locations/<town>.html`. Live `locations.json` only has 6 towns
  (Colne, Nelson, Barrowford, Brierfield, Foulridge, Trawden) — narrower than the
  Pendle + Craven expansion agreed in this document. Since this is being treated as
  a new build, keeping the expanded list is fine, but the existing `_redirects`
  file maps some legacy URLs and will need rewriting for the new `/areas/[slug]`
  scheme (clean URLs, no `.html`).
- **Images**: 13 photos to migrate to `public/images/legacy/`, descriptively named
  already. Two are heavy — `background.png` (1.9 MB, used as the hero backdrop
  behind the announcement bar/header on every generated page) and `background2.png`
  (1.3 MB) — `next/image` will fix this in Prompt 8. `.DS_Store` present, leave
  behind.
- **`Organization` JSON-LD bug to fix**: `prepare-site.js:52` currently sets `logo`
  to `photo-roof-ridge-tiles.jpg` (a jobsite photo) — invalid for Google's logo
  rich-result requirement, needs the new real logo once designed.

---

## 1. Context

- **Old/current site:** live at trustedroofrepairs.uk, static HTML + Tailwind CDN +
  vanilla JS component loaders (`menu-loader.js`, `analytics-config.js`,
  `analytics.js`). Reasonably fresh-looking, single-page-feel homepage with
  `/gutters`, `/broken-tiles`, `/roof-leaks`, `/chimney-repairs`, `/services`,
  `/locations/`, `/blog/` referenced.
- **Why rebuilding:** move to a proper local-SEO page-generation engine (one
  data file → many town pages) instead of hand-coded static HTML, and get onto a
  maintainable, typed, statically-generated stack.
- **Migration constraint:** relaxed per client decision (treated as new build — see
  §0). Same domain will be kept, and matching existing slugs where sensible is good
  practice, but this is not a strict SEO-preservation migration.

## 2. Tech stack

Next.js (App Router) + TypeScript — template originally specified Next 15, but
`create-next-app@latest` now ships **Next 16**; project is built on 16, Tailwind CSS v4,
`data/parishes.ts`-equivalent for towns, Web3Forms for the contact form, `next/image`
for photos, Next.js Metadata API + `sitemap.ts` + `robots.ts` + JSON-LD, Vercel
Analytics + GSC, GitHub (private repo, connected early), Vercel hosting, VS Code +
Claude Code.

## 3. Design system

Load the **frontend-design skill** before Prompt 2. Existing brand assets found (see
§0) — build the new palette *around* the real extracted colours (`#1e3a8a` deep
blue primary, `blue-600` action blue, green for WhatsApp/success, warm accent set
for service icons) rather than inventing a fresh direction. The brief is explicit:
**keep the design the same, improve where the skill suggests genuine improvements**
— so this is a refinement pass on an already-decent identity, not a from-scratch
rebrand. Likely refinements to propose (not mandates): a slightly more distinctive
type pairing beyond Tailwind CDN defaults, tightened spacing/shadow scale, a proper
component library instead of ad-hoc Tailwind classes repeated per section.

## 4. Core pages

Homepage, 4–5 service pages, Contact, Gallery, Reviews, About — per template shape.
Match current site's section order on the homepage (hero → services grid → trust
section/testimonials → promise/USPs → areas covered → CTA band → SEO footer hub)
since that structure is working content-wise; just needs technical regeneration.
The old site's blog teaser sat between areas covered and the CTA band; it is
dropped, per the client's confirmed cut of Blog from scope entirely (see Stage 3
changelog). Nothing replaces it — the sections either side simply meet.

## 5. Image pipeline

Standard 10-stage pipeline. Current site's real jobsite photos (gutter cleaning,
broken slate tile, ceiling leak damage, chimney flashing, roof ridge tiles, broken
clay tiles/guttering) should be migrated as real assets — good trust signal, keep
them. Nano Banana only for non-photographic gap-fill (e.g., an area-coverage map
graphic for `/areas`), never to replace or fabricate jobsite photos.

## 6. Local SEO page engine

Per §0 geography table above. `data/parishes.ts`, `dynamicParams = false`,
`generateStaticParams`, unique `generateMetadata` per town, genuinely localized
intro copy per town (not spun), `/areas` hub reachable in one click from every town.

## 7. SEO infrastructure

- `buildMetadata()` helper, canonical base `https://trustedroofrepairs.uk`
- JSON-LD `RoofingContractor` (schema.org subtype) + `Service` schema
- `sitemap.ts`, `robots.ts` (disallow `/style-guide`)
- Since this is a new build, not a preservation migration: still add basic
  HTTP→HTTPS redirect and keep matching slugs (`/gutters`, `/broken-tiles`,
  `/roof-leaks`, `/chimney-repairs`) as a courtesy, but a full old-URL→new-URL
  redirect map is not required.

## 8. Phased build plan

| Phase | What | Output |
|---|---|---|
| 0 | Discovery | This document — mostly done; open TODOs listed below |
| 1 | Scaffold | Next.js + Tailwind project, GitHub repo |
| 2 | Design system | Refined tokens from existing brand colours, `/style-guide` |
| 3 | Core pages | Home, Services, About, Contact, Gallery |
| 4 | Local SEO engine | `data/parishes.ts` (Pendle + Craven), `/areas/[slug]`, `/areas` hub |
| 5 | SEO infrastructure | Metadata, JSON-LD, sitemap, robots |
| 6 | Forms + integrations | Web3Forms contact form, click-to-call, map |
| 7 | QA | Responsiveness, Lighthouse, broken-link check |
| 8 | Deploy | GitHub → Vercel, domain, HTTPS |
| 9 | SEO handover | GSC verification (fresh, new-build branch), sitemap submission |

## 9. Site architecture

```
/                          → Home
/services/                 → Services overview
/gutters/                  → Gutter Cleaning & Repairs
/broken-tiles/             → Slipped & Broken Tile Repairs
/roof-leaks/                → Small Roof Leak Repairs
/chimney-repairs/          → Chimney & Flashing Repairs
/areas/                    → Hub page listing all covered towns
/areas/[slug]/             → Pendle + Craven town pages (see geography table)
/gallery/
/reviews/
/faq/
/about/
/contact/
sitemap.xml, robots.txt
```

---

## 10. Claude Code prompts — ready to paste, in order

### Prompt 1 — Project scaffold
```
Set up a new Next.js 15 project using the App Router and TypeScript in this folder.
Add Tailwind CSS v4. Add ESLint and Prettier with sensible defaults.
Create this initial folder structure:
- app/(marketing)/ for public pages
- components/ui/ for shared components
- data/ for structured content (services.ts, parishes.ts)
- lib/ for helpers (e.g. seo.ts for metadata helpers)
- public/images/legacy/ for migrated photos
Initialize a git repository and create a sensible .gitignore for Next.js.
Do not add any content yet — just the scaffold.

Before doing anything else, look at the existing project folder at
/home/richard-miller/dev/website-projects/trustedroofrepairs-uk/ — the live site's
source sits in its reference/ subfolder, and the project root is otherwise clean.
Read the structure, note anything not visible in the single index.html I've already
reviewed (particularly the site-header/site-footer components loaded via
menu-loader.js, any logo file, the build script, the contact form backend, and the
analytics setup), and tell me what you find before we proceed to Prompt 2.
```

### Prompt 1b — Confirm placement and finish the scaffold
```
Place the Next.js scaffold directly in the project root
(/home/richard-miller/dev/website-projects/trustedroofrepairs-uk/), alongside the
existing reference/ folder — do not nest it in a further subfolder. reference/
stays exactly as-is, read-only source material; nothing in it should be modified or
deleted.

Confirmed no filename collisions, so proceed: copy the scaffold in, add Prettier,
create the folder structure (app/(marketing)/, components/ui/, data/, lib/,
public/images/legacy/), run npm install, and git init with a proper .gitignore.

Two corrections to carry forward into later prompts, noted for the log:
- No logo exists anywhere in the source (the current mark is a Font Awesome glyph,
  not a real asset) — Prompt 2 needs to design one, not reuse one.
- The Organization JSON-LD in the old prepare-site.js incorrectly used a jobsite
  photo as the logo field — make sure the rebuilt LocalBusiness schema in Prompt 7
  uses the real new logo instead.

Write a short docs/stage-1-scaffold.md summarizing what was found and done.
```

### Prompt 2 — Design system
```
Use the frontend-design skill to establish a design system for Trusted Roof
Repairs, a UK small-jobs roofing company based in Colne, Lancashire. The brand
should stay close to its current identity — the brief is to refine, not
replace — while improving on the current Tailwind-CDN, ad-hoc-classes approach.

The current live site's real colours to build from:
- Primary deep blue #1e3a8a
- Action blue (blue-600, ~#2563eb) for primary CTAs
- Green (WhatsApp/success states)
- Background slate-50, body text slate-800
- Warm accent colours used per service icon (green/orange/blue/red/purple) — keep
  this colour-coded-by-service pattern if it still tests well
Font: Lexend (Google Fonts) — keep unless you find a stronger, similarly legible
alternative worth proposing.

Define in tailwind config + a design-tokens file: refined type scale, spacing/
radius/shadow scale, button variants (primary CTA, secondary/WhatsApp, ghost), and
a Card component for services/testimonials. Build a /style-guide page (not linked
in nav) so I can review before real pages are built. Tone: trustworthy, local,
friendly, "no job too small" — not generic corporate SaaS.

No real logo exists in the source (confirmed) — the current mark is just a Font
Awesome house/chimney glyph in a circle, rendered at runtime, not an owned asset.
Design a simple, real logo mark for Trusted Roof Repairs as part of this stage
(SVG, works at favicon size and full header size) — keep it in the same spirit as
the current glyph-in-circle concept if that reads well, or propose an improved
alternative, your call, but it needs to be an actual owned asset this time, not a
CDN icon. Also produce a proper favicon set from it (no favicon currently exists
anywhere on the live site).

Also carry forward: nav is Services, Areas Covered, Gallery, Reviews, FAQ, About,
Contact, with a persistent top announcement bar (phone + WhatsApp) above the main
header, and the tagline "Colne's Specialist for Small Roof Repairs" under the logo
next to the business name.
```

### Prompt 3 — Homepage
```
Build the homepage at app/page.tsx using the design system. Match this section
order from the current live site (refining execution, not the structure):
1. Header: logo, nav (Services, Areas Covered, Gallery, Reviews, About, Contact),
   phone number prominent, "Get a Quote" CTA
2. Hero: "We Do The Small Roof Jobs That Big Companies Won't" headline (keep this
   copy — it's a real differentiator), subheadline mentioning Colne and the small-
   jobs positioning, Call + WhatsApp CTAs, real project photo
3. Services grid (5 items: gutter cleaning, tile repairs, leak repairs, chimney
   repairs, general roof health checks — icon + short description + link)
4. "Areas We Cover" teaser linking to /areas
5. Trust section — reviews summary (wire to data/reviews.ts, currently placeholder
   content, flagged separately), real photos grid
6. "Our Promise" USPs (answer the phone / honest upfront prices / tidy up after
   ourselves — keep this copy, it's good and specific)
7. Contact/quote CTA band
8. Footer with services list, areas covered links, contact details
Fully responsive, mobile-first, semantic HTML, accessible markup.
```

### Prompt 4 — Service pages
```
Create service pages under app/(marketing)/services/ for:
- gutters (Gutter Cleaning & Repairs)
- broken-tiles (Slipped & Broken Tile Repairs)
- roof-leaks (Small Roof Leak Repairs)
- chimney-repairs (Chimney & Flashing Repairs)
Keep the same URL slugs as the current live site (no leading /services/ prefix,
matching e.g. trustedroofrepairs.uk/gutters) so any existing backlinks or bookmarks
still resolve.

Each should share components/ServicePageLayout.tsx: hero with service name,
description, "what's included" list, before/after or example photo section, FAQ
section, closing CTA to /contact. Populate real, specific copy per service — UK
English, practical and confidence-inspiring, matching the site's existing friendly
"no job too small" tone. No generic AI filler phrases.

Also add a /services overview page covering all 4, plus "General Roof Health
Checks" as a described offering (storm-damage checks, photos, honest advice) —
this doesn't need to be its own dedicated page unless the client asks for one.
```

### Prompt 5 — Local SEO parish/town page engine
```
Create data/parishes.ts exporting a typed array of objects, one per town/parish,
with fields: slug, name, district, tier (1, 2, or 3), nearbyLandmarks (string
array, genuinely researched per town — not invented), distanceFromBaseMiles
(number, approximate from Colne).

Populate it with this list (confirm with me before treating as final — this
corrects an earlier brief that mistakenly referenced the full West Yorkshire
parishes list; the business is actually in the Borough of Pendle, Lancashire,
with Craven, North Yorkshire and the western edge of the Bradford district, West
Yorkshire as its deliberately-included neighbours across the county border):

Tier 1 (0–5 miles): Colne, Nelson, Barrowford, Trawden Forest, Laneshaw Bridge,
Foulridge

Tier 2 (5–12 miles): Brierfield, Earby, Barnoldswick, Kelbrook and Sough,
Salterforth, Blacko, Higham-with-West Close Booth, Goldshaw Booth,
Barley-with-Wheatley Booth, Skipton, Haworth Cross Roads and Stanbury, Oxenhope

Tier 3 (12–20 miles): Reedley Hallows, Roughlee Booth, Old Laund Booth, Bracewell
and Brogden, Newchurch-in-Pendle, Gargrave, Cross Hills/Glusburn, Keighley,
Silsden, Steeton with Eastburn, Cullingworth

Then build a dynamic route at app/(marketing)/areas/[slug]/page.tsx that:
- Uses generateStaticParams to pre-render a page for every entry
- Uses generateMetadata for a unique title/description per town (e.g. "Roof
  Repairs in {name}, Lancashire | Trusted Roof Repairs")
- Renders: H1 with town name, a genuinely localized intro paragraph referencing
  the district and real nearby landmarks, the services as a linked list, a
  project photo, an embedded Google Map centred on the town, a reviews snippet,
  and the standard CTA
- Includes JSON-LD (Service + LocalBusiness with areaServed) in the page head

Build /areas/page.tsx as a hub page listing all towns grouped by tier, each
linking to its town page — every town page must be reachable in one click.
```

### Prompt 6 — Contact form + analytics
```
Build /contact/page.tsx with a contact form (name, phone, email, address/postcode,
message, dropdown for "which service do you need"). Submit client-side to Web3Forms
(I'll provide the access key) with proper validation and success/error states.
Include the business phone number as a prominent click-to-call link and a WhatsApp
link (+44 7486 534 895), and embed a Google Map of the Colne base.

A business email exists in the old build script (info@trustedroofrepairscolne.co.uk,
prepare-site.js:15) but it's on the old domain — confirm with me that it's still
live and receiving mail before wiring it into Web3Forms notifications as the
receiving address. Don't assume it's active just because it's in the code.

Note: the old site used Netlify Forms with a generate_lead GA4 event firing on a
dedicated /thank-you page. This is a real swap, not a like-for-like migration —
build an equivalent success state (either a proper /thank-you route or an in-page
success state) that still fires a generate_lead conversion event, so lead tracking
doesn't silently break in the switch.

Port the event-tracking logic from the old analytics.js (call clicks, WhatsApp
clicks, email clicks, form submits, 50%/90% scroll depth, generate_lead) into the
new site using GA4 property G-WYY6T9CCRT — reuse that existing logic rather than
designing new tracking from scratch, it's already well thought through.
```

### Prompt 7 — SEO infrastructure
```
Add app/sitemap.ts including every static page plus every generated /areas/[slug]
page from data/parishes.ts. Add app/robots.ts allowing all crawling, disallowing
/style-guide, pointing to the sitemap.
Add lib/seo.ts generating consistent Metadata objects (title template, description,
canonical URL using https://trustedroofrepairs.uk as the base, OpenGraph tags,
default social share image) — use across every page.
Add JSON-LD LocalBusiness schema (type RoofingContractor) to the root layout with
business name, address, phone, opening hours, and areaServed listing Tier 1 and
Tier 2 towns from data/parishes.ts. Use the real logo designed in Prompt 2 for the
`logo` field — the old site incorrectly used a jobsite photo there, don't repeat
that. Add the full favicon set (also from Prompt 2) via Next's file-based
metadata icons.
```

### Prompt 8 — Image migration
```
Copy the 13 images from reference/ (already descriptively named, no mapping needed)
into public/images/legacy-raw/. Write a script (scripts/process-legacy-images.ts)
that optimizes and resizes them for web (max width 1920px, compressed) and outputs
to public/images/ — pay particular attention to background.png (1.9 MB, used as
the hero backdrop on every page in the old site) and background2.png (1.3 MB),
both currently unoptimized. Leave .DS_Store behind, don't copy it.

Before treating the homepage hero photo (workman in a blue hard hat, arms crossed)
as a real trust-signal photo, check reference/ for any source/provenance info on
it — if it's stock rather than a genuine photo of this business's own team, tell me
before wiring it in, per the "no fabricated trust signals" rule; we may want to
flag it as an open TODO rather than migrate it as-is.

Then update the homepage, service pages, and gallery page to use next/image with
these real photos instead of placeholders.
```

### Prompt 9 — Pre-launch QA
```
Run through the whole site and check: every internal link resolves, every page has
a unique title and meta description, all images have meaningful alt text, the site
is fully responsive from 360px to 1920px wide, no console errors, and Lighthouse
scores are reasonable for Performance, Accessibility, Best Practices and SEO. Fix
anything found. Build app/not-found.tsx as a friendly branded 404 page with links
back to Home and Areas.

Also flag clearly in your output: the Reviews section is still using placeholder
testimonials (Dave T./Sarah M./John P.) — this must not go live as real content.
```

### Prompt 10 — Deployment prep
```
Prepare this repo for deployment: add a proper README with setup instructions,
make sure environment variables (Web3Forms key etc.) are read from process.env
and never hardcoded, add a .env.example file, and add a next.config.ts with
images.domains configured if needed. Do not deploy — I'll connect this repo to
Vercel manually.
```

---

## 11. Principles carried across every rebuild

Unchanged from the template — review-gated checkpoints, never fabricate data,
single source of truth per data type, prefer real assets, reversible until sign-off,
honest provenance, a report at every stage, design fits the business, use named
skills at named stages.

## 12. Go-live execution

Same as template §12, with two branch differences from a straightforward new
build:
- Since this is being treated as a **new build** rather than a preservation
  migration, §12D's GSC step should follow the "For new builds" path (create/
  verify a domain-level property fresh, submit sitemap, request indexing on
  homepage + Tier 1 towns) rather than the "check-for-existing-property-first"
  migration path — though it's still worth a quick check for a pre-existing GSC
  property, since the domain has been live.
- **The site has already been through one domain migration before this rebuild**:
  `prepare-site.js` lists four `trustedroofrepairscolne.co.uk` variants in an
  `oldDomains` array — meaning trustedroofrepairs.uk itself was likely reached via
  redirects from that earlier domain. Check whether those redirects are still live
  and worth preserving (someone may still land on the old domain from old
  backlinks/bookmarks/citations) rather than letting them quietly 404 once this
  rebuild goes live.

---

## Open TODOs before/during build (do not let these slip)

- [ ] Real founding date / "years established" figure — not yet provided
- [x] Business email address — **found: info@trustedroofrepairscolne.co.uk in old
      build script, but on the old domain — confirm it's live before Prompt 6**
- [ ] Check whether trustedroofrepairscolne.co.uk (old domain, 4 variants listed in
      prepare-site.js's oldDomains array) has live redirects worth preserving —
      the current site itself was likely reached via a prior domain migration
- [ ] Exact base address/postcode
- [x] Real logo file — **resolved: confirmed none exists, Prompt 2 designs one**
- [ ] Favicon set — none exists, part of Prompt 2's logo work
- [ ] Confirm hero photo (workman, blue hard hat) provenance before Prompt 8
      migrates it as a real trust signal
- [ ] DNS registrar / GSC property check (light-touch, not migration-critical, but
      still needed for go-live per §12)
- [ ] **Real reviews** to replace the 3 confirmed-placeholder testimonials before
      launch — source from Google Business Profile/Facebook
- [ ] Confirm Tier 1/2/3 geography table above before Prompt 5 is run (note: old
      site's locations.json only covers 6 towns — Colne, Nelson, Barrowford,
      Brierfield, Foulridge, Trawden — the expanded Pendle + Craven + West
      Yorkshire border list is a deliberate scope increase, confirm that's still
      wanted)
- **{{date}}** — Stage 1 complete and committed. Scaffold placed in project root,
  `reference/` verified byte-identical before/after (md5sum, not just trusting
  `.gitignore`). Build/lint/format all pass. Fixed a real bug along the way:
  Tailwind v4 was auto-scanning `reference/`'s old HTML as source, pulling in a
  dead `background2.png` reference and failing the build — scoped scanning to
  owned code (`source(none)` + explicit `@source` entries in globals.css; any new
  top-level source dir needs adding there too). Built on Next 16, not 15
  (`create-next-app@latest` no longer offers 15) — Claude Code using Next's
  bundled docs rather than training-data idioms going forward. Deleted Next's
  default favicon.ico rather than leaving a fake asset in place of the real one
  Prompt 2 will design. Two new findings: a business email exists in the old build
  script (info@trustedroofrepairscolne.co.uk) but on the old domain, needs
  confirming live before Prompt 6; the site has already been through one prior
  domain migration (from trustedroofrepairscolne.co.uk, 4 variants listed) with
  possible live redirects worth preserving at go-live. `npm audit`'s 2 moderate
  PostCSS advisories left unfixed deliberately (fixing would downgrade to
  Next 9.3.3) — revisit at QA stage. Ready for Prompt 2.
- [ ] Web3Forms access key
- [ ] Rewrite `_redirects` for the new clean-URL `/areas/[slug]` scheme (old site
      used `.html` extensions and `/locations/<town>.html`)

---

## Log

- **{{date}}** — Project plan created in Claude chat from MASTER-REBUILD-TEMPLATE.md
  and the uploaded index.html. Geography corrected from West Yorkshire (incorrect)
  to Pendle + Craven (correct). Reviews confirmed placeholder. Domain treated as
  new build per client decision. Ready for Prompt 1.
- **{{date}}** — Claude Code ran Prompt 1's reconnaissance. Folder structure
  clarified: reference/ is a subfolder of the main project folder holding the live
  site's source, project root is clean. Findings: no logo exists anywhere (current
  mark is a runtime Font Awesome glyph); no favicon; Organization JSON-LD
  incorrectly used a jobsite photo as logo; header/footer are build-generated by a
  ~1,000-line prepare-site.js and rendered client-side, invisible to non-JS
  crawlers (good rebuild justification); contact form is Netlify Forms, not
  Web3Forms, with a generate_lead GA4 event tied to a thank-you page; real GA4
  property G-WYY6T9CCRT with solid existing event tracking worth porting; old
  locations.json covers only 6 towns vs. the expanded Pendle + Craven list agreed
  here; 13 images to migrate, 2 unoptimized backgrounds. Screenshot of the live
  rendered homepage also surfaced the tagline "Colne's Specialist for Small Roof
  Repairs" and a FAQ nav item not visible in the static HTML. Plan and Prompts
  2/6/7/8 updated accordingly. Scaffold to be placed directly in project root.
  Next: send Prompt 1b to place the scaffold, then proceed to Prompt 2.
- **{{date}}** — Stage 2 (design system) built, then the initial disc-and-chevron
  logo was rejected on review and rebuilt as a shield mark (roofline + green tick)
  per client's own SVG concept. Two measured deviations from the brief, both
  contrast-driven: the original #0F4C81→#2D6EA8 gradient on navy measured ~2.2:1
  and the roofline nearly disappeared even at 128px, so it was reconciled to the
  site's own brand-600 (#2563eb) → brand-400 (#60a5fa) tokens instead of adding a
  third blue; and the 16px favicon drops the roofline entirely (shield + tick
  only, ~8:1 contrast) since roofline+tick together dissolved to ~2.5:1 at that
  size — full mark carries from 32px up. On-navy variant outlines the shield
  (limestone stroke) rather than inverting it, keeping one artwork file instead of
  two variants. Colours read as CSS vars in the component; public/brand/*.svg
  files duplicate the hexes literally since sharp rasterises with no :root to
  resolve against (documented in both files). Open item: roofline/tick spacing
  feels tight at 44px header size — minor geometry tweak available if wanted.
  Reviewable at /style-guide before wiring into header/schema/favicon. Awaiting
  client review before Prompt 3.
- **{{date}}** — Client reviewed /style-guide in person: the 44px spacing was fine
  as-is, no tweak needed. But on seeing the full size ladder side-by-side, decided
  to drop the roofline entirely and standardise on the "compact" cut (shield +
  green tick only) at every size, not just 16px. Simpler mark, no size-dependent
  variation to maintain, and avoids the roofline/tick contrast problems that drove
  the original two-cut design. Sent to Claude Code to rebuild as the single mark
  and finish Stage 2 sign-off.
- **{{date}}** — Single-mark rebuild done: two paths only (shield #172554, tick
  #25d366), verified identical from 16px through the 512px schema raster,
  including pulling frames back out of the generated .ico. `variant` prop,
  `logo-mark-compact.svg`, the 32px boundary, and the `trr-roof-gradient` (and its
  duplicate-ID caveat) all retired along with the roofline. `logo-mark-square.svg`/
  `logo-mark-maskable.svg` kept as platform crops, not mark variants — documented
  as such so they don't get confused with what was just removed. **Deliberate
  trade-off, logged in docs/stage-2-design-system.md**: the mark now carries no
  roofing reference and no brand blue standalone — it's a trust badge, not a
  roofing badge, outside a lockup with the wordmark (favicon, home-screen icon,
  any future social avatar). Accepted as the right call: the business's actual
  differentiator is reliability ("we answer the phone," "no nasty surprises"), which
  a shield+tick arguably communicates better alone than a roofline would anyway.
  **Stage 2 NOT yet fully sign-off-able** — header and /style-guide show the mark
  consistently, but SiteHeader/SiteFooter aren't wired into the homepage yet
  (correctly deferred to Prompt 3, not a gap in Stage 2's own scope). onDark
  outline variant verified on the style guide's on-navy card, ready for when the
  footer lands. Nothing committed yet — working tree only, pending go-ahead.
- **{{date}}** — Business phone number changed to **+44 7486 534 895**, superseding
  07467 062511 site-wide (header, hero CTAs, click-to-call, WhatsApp links,
  eventual LocalBusiness schema). Only two literal occurrences existed in this
  plan doc (both updated) — every other reference to "phone" was generic and picks
  up the new number automatically. **Timing risk**: this correction landed after
  Prompt 3 (homepage) may have already been sent/run with the old number — needs
  checking against what Claude Code actually built before treating Stage 3 as
  correct, not assumed fixed by this doc update alone.
- **{{date}}** — Client asked to deliberately include West Yorkshire border towns
  (Keighley/Haworth/Oxenhope/Silsden area, western Bradford district) alongside
  Pendle + Craven, since they're only 10–15 miles across the county border from
  Colne. This is a genuine scope expansion, not a repeat of the original West
  Yorkshire mix-up. Geography table and Prompt 5 updated to a three-county mix:
  Pendle (Lancashire) + Craven (North Yorkshire) + western Bradford district (West
  Yorkshire). Still needs final client sign-off before Prompt 5 is run.
- **{{date}}** — Stage 3 (homepage) built, Stage 2 committed, Stage 3 left
  uncommitted pending review. Lint/build/format pass.
  **Urgent, independent of this project**: `background2.png` (live site's mobile
  hero — most of current real traffic) has fabricated trust claims rasterised into
  the pixels — "20+ Years Experience" (the exact figure §0 flagged as an
  unresolved TODO not to invent) and a fake Trustpilot "Excellent" badge citing
  2,465 reviews, using Trustpilot's own branding. `background.png` (desktop) is the
  same stock model with no licence/provenance on file. Since the claims are
  rasterised into the image itself there's no partial fix — the image has to come
  down from the **live** site, separately from and sooner than this rebuild.
  Fake reviews/ratings have been a banned practice under the UK's DMCC Act 2024
  since April 2025, with liability sitting on the trader. Recorded in CLAUDE.md.
  Neither image was migrated into the rebuild; hero-photo-provenance TODO closed
  as "resolved: it is stock."
  On reviews: `reviewsArePlaceholder` in data/reviews.ts drives a visible on-page
  notice in **production** (not dev-only), and blocks Prompt 7 from emitting
  Review/AggregateRating JSON-LD while true — removing the flag and adding real
  reviews is now necessarily the same edit, so they can't drift apart.
  Responsive fixes made along the way: header nav (7 items + tagline + phone + CTA)
  overflowed at 1280px, so tagline/phone now show only at `xl`+, with the sticky
  bar carrying the number below that — verified 1024–1920px, no wrap. The nowrap
  fix broke the footer lockup into the "Services" column; fixed with uneven
  columns and dropping the redundant footer tagline (bounding-box checks missed
  this since they don't catch overflowing text — caught via full-page screenshot
  instead). Mobile hero: consolidated to one copy source with a reflow clause
  below `sm` rather than the old site's duplicate-section approach, so headline and
  CTAs can't drift between breakpoints — Call clears the fold at 360/390/414;
  WhatsApp sits 19px under the fold at 360, accepted rather than shrinking tap
  targets, since the sticky bar always carries both anyway.
  **Nav finalized**: Services, Areas Covered, Gallery, Reviews, FAQ, About, Contact
  — Home and Blog dropped (logo serves as home link), "Locations" renamed "Areas
  Covered" to match the /areas slug. **Client confirmed cutting Blog from scope
  entirely** (not deferred) — site architecture and all nav references updated
  accordingly; no blog teaser section, no /blog route planned.
  Photo grid section titled "The kind of jobs we do" rather than "Recent work" —
  deliberate under-claim, since reference/ has no date/location metadata for these
  photos and, after what the hero images turned out to be, erring toward not
  claiming things that can't be backed up.
  Known gap, expected not a defect: /gallery, /areas, /reviews, /faq, /about,
  /contact all 404 until Prompts 4–6 build them.
  **Resolved (was open)**: the old number *had* landed in this build — the
  correction arrived after Stage 2 wrote `contact` in `lib/design-tokens.ts`.
  Fixed before the Stage 3 commit. Two sites held it: the `contact` token itself
  (which every consumer reads, so one edit corrected the header, hero CTAs,
  announcement bar, sticky bar, footer and CTA band together), and the style
  guide's CTA-pairing demo, which had **hardcoded** the number instead of
  importing the token — that hardcode is why it could drift at all, so it now
  imports `contact` like everything else rather than just being retyped.
  Display format is national (`07486 534895`), matching the old site's
  `07467 062511` convention and UK local-trade norms; `tel:`/`wa.me` use E.164
  (`+447486534895`). The plan doc's `+44 7486 534 895` is the same number.
  Remaining occurrences of the old number are all under `reference/` — the
  read-only snapshot of the live site, correct to leave as-is.
  **Open**: the live site has `/blog/` plus four posts indexed on the domain
  being kept. Cutting Blog means those URLs 404 after launch. Decide redirect
  policy (probably 301 → `/` or the closest service page) in Prompt 7 alongside
  `sitemap.ts`/`robots.ts`. Not a Stage 3 blocker; nothing links to them from the
  new build.
