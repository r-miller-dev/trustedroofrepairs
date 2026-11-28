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
- Founding date: **CONFIRMED — April 2004.** As of the rebuild's launch window
  (2026) this makes ~22 years of trading. This can now be used honestly in the
  rebuild ("since 2004" / "20+ years" etc.) — it's real and confirmed, not
  invented. Note the current LIVE site's "20+ Years Experience" claim (flagged
  as unsubstantiated fabrication when we didn't have a founding date) turns out
  to be numerically plausible now that we do — but that does NOT retroactively
  clear the live-site issue, which is really about the fake Trustpilot badge
  and the claim being asserted with zero substantiation at the time, not about
  whether the number happens to check out. Still needs to come down from the
  live site independent of this.
- Phone: **+44 7486 534 895** (updated — old number was 07467 062511, superseded;
  also used for WhatsApp)
- Email: **CONFIRMED — info@trustedroofrepairs.uk (on-domain), live.** Web3Forms
  signup in progress — Richard has signed up but is waiting on the
  confirmation email from Web3Forms before the access key is available.
- Physical base: **5, The Arcade, Colne, Lancashire, BB8 0HX.** Google Business
  Profile listing needs updating to match (flagged by Richard as outstanding —
  add to TODO).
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
- Domain registrar / DNS host: **TODO — needed to answer this, Richard added a
  DNS TXT record for GSC verification but the registrar/host itself wasn't
  named**
- Existing GSC property: **RESOLVED — fresh domain property created and
  verified under Richard's own Google account** (verified via DNS TXT, per
  the "for new builds" path this doc always called for — not a preservation
  migration, so no need to hunt for a prior owner's property). Sitemap
  submission held until the rebuild is actually live.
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
  | 2 (5–12 mi) | Brierfield, Earby, Barnoldswick, Kelbrook and Sough, Salterforth, Blacko, Higham-with-West Close Booth, Goldshaw Booth, Barley-with-Wheatley Booth, Skipton (N. Yorks), Haworth, Cross Roads and Stanbury (W. Yorks), Oxenhope (W. Yorks), Clitheroe | 5–12 miles |
  | 3 (12–20 mi) | Reedley Hallows, Roughlee Booth, Old Laund Booth, Bracewell and Brogden, Newchurch-in-Pendle, Gargrave (N. Yorks), Cross Hills/Glusburn (N. Yorks), Keighley (W. Yorks), Silsden (W. Yorks), Steeton with Eastburn (W. Yorks), Cullingworth (W. Yorks), Preston | 12–20 miles |
  | 4 (20–40 mi) — **"Extended Reach" tier, different copy tone** | Blackpool | ~38 miles |

  This is a small-jobs roofer, so Tiers 1–3 stay realistic — no 20+ mile callouts
  for a gutter clean. Keighley itself is a genuinely large town (pop. ~56,000) so
  it's worth a proper Tier 3 page even at the edge of range, given the search
  volume it likely carries.

  **Tier 4 is structurally different, not just further away.** Real work has
  happened in Blackpool (confirmed via the gallery photo intake), but at ~38 miles
  it contradicts the "your local small-jobs roofer" framing that Tiers 1–3 use —
  the client has explicitly said current focus is smaller local jobs, with the
  wider-reach photos serving as capability proof rather than a signal of active
  local service. **Tier 4 pages should be copy-differentiated**: not "your local
  roofer in Blackpool," but something like "we've completed roofing projects in
  Blackpool — get in touch to discuss larger jobs," genuinely reflecting that
  it's project-based reach, not routine local coverage. This keeps the page
  honest (real work happened there, worth ranking for) without implying same-day
  local service the business isn't positioning itself to offer. **Flag this whole
  table for final client sign-off before Prompt 5.**
- Real per-town landmark/district detail for the `getLocalIntro()` copy must be
  genuinely researched per town (not invented) — this is Claude Code work during
  Prompt 5, sourced from real local knowledge (Wikipedia, council sites), not
  filler text repeated with the town name swapped in.

**SUPERSEDED — see Prompt 5 completion log entry below.** The table above was
the pre-build draft and has known errors (Craven/Pendle county mislabeling,
Newchurch-in-Pendle listed as separate from Goldshaw Booth, Preston's distance
wrong, two defunct parish names). `data/parishes.ts` — built with real research,
not the estimates below — is now the authoritative town list at **31 towns**,
not 32. Don't use the table below for anything except historical context on how
the scope was originally reasoned about.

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
- **GA4 property in use on the live site**: `G-WYY6T9CCRT` in `analytics-config.js`.
  The existing `analytics.js` has genuinely useful event tracking (call/WhatsApp/
  email clicks, form submits, 50%/90% scroll depth, a `generate_lead` event on
  the thank-you page) — **the event vocabulary/logic is worth porting into the
  rebuild.** **However: this property sits on an account Richard doesn't
  control** (confirmed later in the project) — so the rebuild needs a genuinely
  new GA4 property created under Richard's own Google account, with the same
  event logic pointed at the new measurement ID rather than reusing
  G-WYY6T9CCRT. No historical data carries over; this is a fresh property.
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
section/testimonials → promise/USPs → areas covered → blog teaser → CTA band →
SEO footer hub) since that structure is working content-wise; just needs technical
regeneration.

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
| 3 | Core pages + Gallery | Home, real photo gallery (per-job, from client's own photos), Services, About, Contact |
| 4 | Local SEO engine | `data/parishes.ts` (Pendle + Craven), `/areas/[slug]`, `/areas` hub |
| 4b | Service × town matrix — **done** | 155 town-specific service pages, health-checks page, original bug fixed |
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
/cherry-picker-hire/       → Operated Cherry Picker Hire (separate business line)
/areas/                    → Hub page listing all covered towns
/areas/[slug]/             → Pendle + Craven town pages (see geography table)
/gallery/                  → Gallery hub (one tile per job)
/gallery/[job-slug]/       → All photos for one job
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

### Prompt 3b — Gallery photo processing (review before wiring in)
```
I've created gallery-intake/ at the project root with one subfolder per job (e.g.
gallery-intake/chimney-repair-barnoldswick/), each containing several photos taken
on a phone (likely HEIC format, unsorted filenames like IMG_4471.jpg). Add
gallery-intake/ to .gitignore — it's a working/intake folder, raw originals
shouldn't be committed as-is.

Write a script (scripts/process-gallery-photos.ts) that, for each subfolder:
1. Reads all image files (jpg/jpeg/png/heic/heif)
2. Converts any HEIC/HEIF to JPEG
3. Sorts photos by EXIF DateTimeOriginal where available, falling back to file
   modified time if EXIF is missing — do NOT sort alphabetically by original
   filename, phone filenames don't reflect shoot order
4. Strips ALL EXIF metadata, especially GPS coordinates, before any output is
   written — these are photos taken at customers' homes, and embedded location
   data must not end up in a published image file
5. Renames files sequentially based on the folder's slug: {folder-slug}-1.jpg,
   {folder-slug}-2.jpg, etc., in the sorted order from step 3
6. Resizes/compresses for web (max width 1920px), same approach as the legacy
   image pipeline used for the old site's photos
7. Outputs to public/images/gallery/{folder-slug}/

Then parse each folder slug to detect a service and a town:
- Service keywords to match: gutter/guttering → "gutters", tile/tiles/slate →
  "broken-tiles", leak → "roof-leaks", chimney/flashing → "chimney-repairs",
  health/inspection → "general" (no dedicated page, use the /services overview)
- Town: match against the slugs in data/parishes.ts (try the longest matching
  substring first, since some town names are multi-word, e.g. "Cross Hills")
- If either doesn't match cleanly, don't guess — leave it unmatched and flag it in
  your output for me to resolve manually

Generate data/gallery.ts: a typed array of job entries, each with slug, title
(derived from the folder name, Title Case), matchedService (slug or null),
matchedTown (slug or null), coverImage (first photo in sorted order), and images
(array of {src, alt}). Auto-generate alt text as "{service label} in {town label},
photo {n}" where both are matched, or a generic fallback like "Roofing work,
photo {n}" where they're not — I'll want to write real captions eventually, but
this is fine to ship with for now.

Don't build any pages yet. Just get me the processed images, gallery.ts, and a
summary of which folders matched cleanly vs which need manual attention. I want to
review the data before anything gets wired into routes.
```

### Prompt 3c — Gallery pages (run after reviewing Prompt 3b's output)
```
Build the gallery routes from data/gallery.ts:
- app/(marketing)/gallery/page.tsx — hub page, one tile per job (cover image +
  title), grid layout matching the design system, using the frontend-design skill
  for the actual layout/composition
- app/(marketing)/gallery/[slug]/page.tsx — full photo set for that job, using
  generateStaticParams, with generateMetadata producing a unique title/description
  per page from the job's title/matched service/matched town
- Add ImageObject/ImageGallery JSON-LD to each job page
- Add gallery images to sitemap.ts as image entries alongside the page URLs, not
  just the page URLs themselves

Confirm the Gallery nav item now resolves to a real page instead of 404.

Note for later: any job with a matchedTown or matchedService should get
cross-linked onto that town's /areas/[slug] page and that service's page once
Prompts 4/5 run (already noted in those prompts) — nothing to do here if those
routes don't exist yet.
```

### Prompt 3b-2 — Cap images and confirm portfolio framing
```
Re-run scripts/process-gallery-photos.ts with a cap of 12 images per job folder
(select evenly across the sorted/chronological order, not just the first 12, so
the cap doesn't accidentally drop the start or end of a job). Regenerate
data/gallery.ts.

Also fix a small inconsistency: the health/inspection → "general" service mapping
should be health-checks to match the id already used in services.ts (moot today
since nothing matched it, but worth fixing before it does).

Confirm the resulting repo size is back to something reasonable before we move to
Prompt 3c.
```

### Prompt 3c — Gallery pages (run after reviewing Prompt 3b-2's output)
```
Build the gallery routes from data/gallery.ts. Important framing: this gallery is
a portfolio proving capability, not a strict list of the 4 core services the site
offers — the client's current focus is smaller local jobs, but these photos (from
the last year, including larger/commercial work) exist to build customer
confidence ("look what we're capable of"), not to imply those are now the core
offering. So:
- The gallery hub shows ALL job folders from data/gallery.ts, not just ones with a
  matchedService — don't filter out unmatched jobs, they're still real proof of
  quality
- Add a short intro line to the gallery hub along these lines: real work,
  genuinely completed by this business, shown as evidence of capability — you
  write the actual copy, keep it in the site's established friendly tone, but the
  intent is "see the quality of work we do" not "these are all our services"
- app/(marketing)/gallery/page.tsx — hub page, one tile per job (cover image +
  title), grid layout matching the design system, using the frontend-design skill
  for the actual layout/composition
- app/(marketing)/gallery/[slug]/page.tsx — full photo set for that job, using
  generateStaticParams, with generateMetadata producing a unique title/description
  per page from the job's title/matched service/matched town
- Add ImageObject/ImageGallery JSON-LD to each job page
- Add gallery images to sitemap.ts as image entries alongside the page URLs, not
  just the page URLs themselves

Confirm the Gallery nav item now resolves to a real page instead of 404.

Note for later: only jobs with a matchedTown or matchedService should get
cross-linked onto that town's /areas/[slug] page or that service's page once
Prompts 4/5 run (already noted in those prompts) — the gallery hub itself stays
inclusive of everything, but the targeted cross-links stay precise, don't put a
conservatory-roof photo on the gutter-cleaning service page just because both
exist.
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

If data/gallery.ts exists by the time you run this (built separately from real
client photos), pull any entries with a matchedService matching this page's slug
and surface them in the "before/after or example photo section" as real evidence,
linking through to the full job gallery at /gallery/[slug]. If it doesn't exist
yet, use placeholder photo treatment as normal — this isn't a blocker.
```

### Prompt 5 — Local SEO parish/town page engine
```
Create data/parishes.ts exporting a typed array of objects, one per town/parish,
with fields: slug, name, district, tier (1, 2, 3, or 4), copyTone ("local" for
tiers 1–3, "extendedReach" for tier 4 — see below), nearbyLandmarks (string array,
genuinely researched per town — not invented), distanceFromBaseMiles (number,
approximate from Colne).

Note: gallery photo processing (an earlier stage) used a placeholder
data/locations.ts for matching since this file didn't exist yet — once you build
the real data/parishes.ts here, re-run the gallery matching step against it and
resolve the town nulls that are genuinely covered by this list (some may now
match: Keighley, Skipton, and Clitheroe are all in the list below).

Populate it with this list (confirm with me before treating as final — this
corrects an earlier brief that mistakenly referenced the full West Yorkshire
parishes list; the business is actually in the Borough of Pendle, Lancashire,
with Craven, North Yorkshire and the western edge of the Bradford district, West
Yorkshire as its deliberately-included neighbours across the county border, plus
a small extended-reach tier where real project work has happened):

Tier 1 (0–5 miles): Colne, Nelson, Barrowford, Trawden Forest, Laneshaw Bridge,
Foulridge

Tier 2 (5–12 miles): Brierfield, Earby, Barnoldswick, Kelbrook and Sough,
Salterforth, Blacko, Higham-with-West Close Booth, Goldshaw Booth,
Barley-with-Wheatley Booth, Skipton, Haworth Cross Roads and Stanbury, Oxenhope,
Clitheroe

Tier 3 (12–20 miles): Reedley Hallows, Roughlee Booth, Old Laund Booth, Bracewell
and Brogden, Newchurch-in-Pendle, Gargrave, Cross Hills/Glusburn, Keighley,
Silsden, Steeton with Eastburn, Cullingworth, Preston

Tier 4 — Extended Reach (20–40 miles): Blackpool

Tiers 1–3 use "local" copy tone: "your local roofer in {town}," same-day/quick-job
framing. **Tier 4 is different and must read differently** — real work has
happened there (confirmed via client photos) but it's project-based reach, not
routine local coverage, and the client's current focus is smaller local jobs.
Tier 4 page copy should read like "we've completed roofing projects in Blackpool —
get in touch to discuss larger jobs," not "your local Blackpool roofer." Don't
apply the same intro template used for Tiers 1–3 to Tier 4 without adjusting the
framing — genuinely write it differently, this isn't just a distance number
increasing.

Then build a dynamic route at app/(marketing)/areas/[slug]/page.tsx that:
- Uses generateStaticParams to pre-render a page for every entry
- Uses generateMetadata for a unique title/description per town (e.g. "Roof
  Repairs in {name}, Lancashire | Trusted Roof Repairs")
- Renders: H1 with town name, a genuinely localized intro paragraph referencing
  the district and real nearby landmarks, the services as a linked list, a
  project photo, an embedded Google Map centred on the town, a reviews snippet,
  and the standard CTA
- Includes JSON-LD (Service + LocalBusiness with areaServed) in the page head
- If data/gallery.ts exists with any entries whose matchedTown equals this town's
  slug, use one of those real photos (with a link through to /gallery/[slug]) as
  the "project photo" instead of a generic/placeholder one — genuine local
  evidence beats a stock image on exactly the pages built to prove local presence.
  If none exist for a given town, fall back to whatever generic treatment you'd
  otherwise use — this isn't a blocker.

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

The old build script (prepare-site.js:15) references info@trustedroofrepairscolne.co.uk
on the old domain, but the confirmed receiving address going forward is
**info@trustedroofrepairs.uk** (on-domain, matches the new-build canonical
domain). Confirm with me that it's live and receiving mail before wiring it
into Web3Forms notifications as the receiving address. Don't assume it's
active just because it's specified here.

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

### Prompt 6b — About, FAQ, Reviews (fixing 3 live nav 404s)
```
Three nav items have pointed nowhere since Stage 3: Reviews, FAQ, and About. No
prompt ever built them — worth fixing now, before Prompt 7 tries to sitemap
"every static page."

/faq — genuine site-level FAQs (service area/towns covered, how quoting works,
response time, what's included in a callout). Build these only from facts
already established elsewhere on this site (service pages, the promise section,
the cherry-picker-hire certification) — nothing new invented here either.

/reviews — do NOT build this as if real reviews exist. Use the exact same
placeholder treatment already live on the homepage (data/reviews.ts,
reviewsArePlaceholder-driven visible warning) — this page should be an honest
extension of that, not a fuller experience that implies more content than
actually exists. When real reviews eventually replace the placeholders, this
page and the homepage section should update together (same data source), not
drift into two different states.

/about — the one that needs the most care. There is still no real founding
date, "years established" figure, or confirmed insurance/accreditation beyond
the cherry-picker-hire operator's IPAF/CSCS certification (which is specific to
that service, not a general roofing accreditation — don't blur the two). Write
honestly from what's actually confirmed: Colne-based, small-jobs specialist
positioning, the real work shown in the gallery, the site's established
promises (answer the phone, honest upfront prices, tidy up after ourselves).
Do NOT invent a founding date, a "years of experience" figure, or any
accreditation not already confirmed elsewhere on this site — if you're tempted
to write something like "established in..." or "with over X years...", stop,
that's exactly the fabrication this project has avoided everywhere else.

Add all three to sitemap.ts and give each proper unique metadata.
```

### Prompt 7 — SEO infrastructure
```
app/sitemap.ts and metadataBase already exist (built ahead of schedule in
Prompt 3c, extended since through Prompts 5/ST2/CP1/6/6b — it should now cover
gallery, areas, the 155 town-service pages, cherry-picker-hire, contact/
thank-you, and about/faq/reviews). Do a pass to confirm nothing's missing rather
than assuming — this file has grown incrementally across many prompts and is
worth actually checking against the real route tree. Add app/robots.ts allowing
all crawling, disallowing /style-guide, pointing to the sitemap.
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
This genuinely hasn't run yet, despite what looked like migrated images being
present. What's actually there is a Stage 3 stopgap: 7 of the 11 non-background
reference photos were copied raw (byte-for-byte, unoptimized, no WebP) directly
into public/images/ back in Stage 3 — data/photos.ts already flags this as
pending. 4 are entirely missing: photo-flat-roof-renovation-liquid-coating.webp,
photo-moss-clear-moss-removal-before-after.jpg, photo-single-garage-roof-kit.jpg,
photo-stone-chimney-stack-slate-roof.jpg.

Do the real version now. Copy all 11 non-background reference images (still
EXCLUDING background.png and background2.png — fabricated trust claims,
confirmed at Stage 3, must never be migrated) into public/images/legacy-raw/.

Write scripts/process-legacy-images.ts that optimizes and resizes for web (max
width 1920px) and outputs to public/images/ as WebP (via sharp's .webp(), same
approach as the gallery pipeline). Use the same WebP-aware metadata/GPS guard
already fixed in the gallery pipeline (scripts/process-gallery-photos.ts) —
don't write a fresh one that could reintroduce the exifr-can't-parse-WebP
near-miss found there. Leave .DS_Store behind, don't copy it.

Replace the 7 raw stopgap copies with the properly-optimized versions, and add
the 4 missing photos. Then update the homepage, service pages, and gallery page
to use next/image with these — remove the Stage 3 stopgap references in
data/photos.ts's pending-comment once this is genuinely done.
```

### Prompt 9 — Pre-launch QA
```
Run through the whole site and check: every internal link resolves, every page has
a unique title and meta description, all images have meaningful alt text, the site
is fully responsive from 360px to 1920px wide, no console errors, and Lighthouse
scores are reasonable for Performance, Accessibility, Best Practices and SEO. Fix
anything found. Build app/not-found.tsx as a friendly branded 404 page with links
back to Home and Areas.

Also confirm the real reviews (8 genuine testimonials, live since RV1) render
correctly and consistently on the homepage, /reviews, and anywhere else they
appear — including the AggregateRating JSON-LD and the areaServed scope fixed
in Stage 7. This replaces the old placeholder-review check, which no longer
applies.

Also specifically re-verify the 1024–1279px band (iPad landscape/small laptops) —
this is where the header falls back to the mobile hamburger menu after the
8-nav-item rebuild for CP1. Confirm the menu opens, lists all 8 items, and every
item reaches its page — this was working when last checked but deserves a
deliberate re-check here rather than assuming it survived everything built since.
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

## 11b. New business line — Operated Cherry Picker Hire

Added mid-build, client-confirmed: a genuinely new offering, not a repositioning of
the roofing-repair brand — client hires trucks from Smart Platforms
(smartplatforms.co.uk) and now wants to offer *operated* hire (truck + qualified
operator) as a real service on this site, added to main nav ("it's a real part of
the business now"). This is distinct from the earlier decision not to add
conservatory/rubber-roofing/Velux service pages — that was about not diluting the
small-jobs roofing positioning; this is a deliberate, separate new line the client
explicitly wants front and centre.

**Reference used**: smartplatforms.co.uk's own self-drive rates page (public
day-rate table, 14 models, £130–£329/day +VAT) and operated-hire page (no public
pricing — "call for a quote"; structured as hero → what you get → operator
certifications → best-for use cases → how it works → FAQs). Useful finding from
their own operated-hire FAQ: **"Most operated hires are based on a standard
working day"** — i.e. operated hire is typically a single job-day booking, not a
multi-day self-drive-style rental. So the new page should offer a **per-day rate**,
not try to replicate Smart Platforms' multi-day discount ladder (which exists for
customers who keep a self-drive machine over several days themselves — a different
business model to what's being offered here).

**Pricing formula (client-specified)**: Smart Platforms' published self-drive 1st-
day rate, ×1.2 markup (this is the client's own truck cost + margin, not Smart
Platforms' rate reproduced as-is), plus a flat £200/day for the operator, plus fuel
charged at cost (variable, confirmed at quote — same "POA" honesty Smart Platforms
itself uses for anything variable, rather than inventing a fixed fuel figure).
**Calculated precisely (not estimated) — use these exact figures:**

| Model | Truck day rate (marked up) | + Operator £200/day | Fuel |
|---|---|---|---|
| Z10 | £156 | £356 | at cost, quoted |
| V11T | £180 | £380 | at cost, quoted |
| V12 | £181 | £381 | at cost, quoted |
| V12T | £194 | £394 | at cost, quoted |
| V12EV | £220 | £420 | at cost, quoted |
| RT13 | £251 | £451 | at cost, quoted |
| S18 | £257 | £457 | at cost, quoted |
| Z20 | £287 | £487 | at cost, quoted |
| S20J | £304 | £504 | at cost, quoted |
| Z21 | £305 | £505 | at cost, quoted |
| Z23 | £344 | £544 | at cost, quoted |
| S27 | £395 | £595 | at cost, quoted |
| V12HY | £220 | £420 | at cost, quoted |
| S18HY | £288 | £488 | at cost, quoted |

All figures ex. VAT, matching Smart Platforms' own convention. Multi-day/longer
projects available on request/quote, not a fixed ladder.

**Certification**: client has confirmed holding the relevant operator
certification (IPAF/CSCS as applicable) — safe to state "qualified operator" on
the page. Same honesty standard applied everywhere else on this rebuild (no
fabricated trust claims, per the background-image issue found earlier).

**Real photo evidence**: a "Cherry-Picker-Hire" folder exists in the photo intake
but almost certainly wasn't picked up by the original gallery script's service
keyword list (gutter/tile/leak/chimney/health don't match "cherry picker"). Needs
a small extension to that script rather than starting fresh.

### Prompt CP0 — Extend gallery processing for the cherry-picker-hire folder
```
The gallery-intake/ folder includes a "Cherry-Picker-Hire" subfolder that wasn't
picked up by scripts/process-gallery-photos.ts's service-keyword matching (its
existing list was gutter/tile/leak/chimney/health — none match cherry picker
work). Add "cherry-picker" as a new matchable service keyword, process this folder
through the same pipeline as before (HEIC conversion, EXIF-date sort, GPS strip,
rename, 12-image cap sampled evenly, resize/compress), and add its entry to
data/gallery.ts like any other job. It won't have a matchedTown (that's fine, not
every job needs one) — matchedService should be "cherry-picker-hire".
```

### Prompt CP1 — Build the Operated Cherry Picker Hire page
```
Build a new page at app/(marketing)/cherry-picker-hire/page.tsx and add "Cherry
Picker Hire" to the main nav (client wants this as a real, visible offering, not a
hidden landing page).

Heads up: Stage 3 already found the header overflowing at 1280px with 7 nav items
(fixed by hiding tagline/phone below xl, sticky bar carrying them instead). Adding
an 8th nav item will likely reintroduce that problem or make it worse — re-check
1024–1920px widths after adding this, don't assume the earlier fix still holds
without verifying.

Structure (loosely following the shape of a well-built industry page I've seen,
adapted to our own design system and copy voice, not copied):
- Hero: what it is (operated truck-mounted cherry picker hire — truck + qualified
  operator), primary CTA to /contact or a phone/WhatsApp CTA matching the rest of
  the site
- "What you get": machine + qualified operator, safe set-up and operation on
  site, delivered/collected
- Operator certification: state the real certification held (IPAF/CSCS as
  applicable) — don't overstate beyond what's actually held
- "Best for" use cases — keep these framed as suitability, not as claimed past
  job history unless data/gallery.ts's cherry-picker-hire entry actually shows
  that kind of work: roof access & inspections, gutter/fascia work at height,
  chimney and flue work, signage/shopfront access, window cleaning at height,
  general property maintenance at height
- The cherry-picker-hire gallery entry (from CP0) spans photos collected over ~21
  months, not one job — when this page references or links to it, frame it as
  example photos of the work, not "a recent job" or "our latest project"
- Pricing table using the exact figures below (do not recalculate — these are
  already computed precisely):

| Model | Truck day rate | + Operator (£200/day) |
|---|---|---|
| Z10 | £156 | £356 |
| V11T | £180 | £380 |
| V12 | £181 | £381 |
| V12T | £194 | £394 |
| V12EV | £220 | £420 |
| RT13 | £251 | £451 |
| S18 | £257 | £457 |
| Z20 | £287 | £487 |
| S20J | £304 | £504 |
| Z21 | £305 | £505 |
| Z23 | £344 | £544 |
| S27 | £395 | £595 |
| V12HY | £220 | £420 |
| S18HY | £288 | £488 |

  All prices ex. VAT. Add a clear note: fuel is charged at cost on top, confirmed
  at quote based on distance from the Colne base — not a fixed figure, be
  transparent this varies rather than inventing a number. Also note multi-day/
  longer projects are available on request rather than trying to replicate a
  multi-day discount ladder — this is a day-rate service.
- If data/gallery.ts has a cherry-picker-hire entry (from Prompt CP0), use those
  real photos on this page rather than generic/stock imagery
- Add Service-type JSON-LD appropriate to equipment hire (use your judgement on
  the right schema.org type, don't force it into the same RoofingContractor
  schema used elsewhere on the site — this is a different kind of offering)
- Add to sitemap.ts

This is a genuinely separate offering from the roofing-repair services, not a
repositioning of the brand — keep that distinction clear in how the page reads,
but it's a real nav item, not a hidden page.
```

## 11c. Service × Town landing page matrix

**Bug that surfaced this**: clicking a service link from any `/areas/[slug]` page
led to the generic service page, which is explicitly titled "...in Colne" — a
Preston visitor clicking "Gutter Cleaning & Repairs" landed on a page naming the
wrong town. Root cause: Prompt 4 built one page per service, not one per
service-per-town, so there was never a Preston-specific gutters page to link to.

**Scope, client-confirmed**: full matrix, all towns including Tier 4, and a new
dedicated page for General Roof Health Checks (previously overview-only). That's
**5 services × 31 towns (post-correction final count — see Prompt 5 completion
log entry below for the 5 corrections applied) = 155
town-service pages**, plus the 5 generic service pages — the single largest stage
of the project, larger than the gallery or the area pages.

**Tier 4 (Blackpool) reuses existing infrastructure, not a new decision**:
`data/parishes.ts` already has a `copyTone` field ("local" for Tiers 1–3,
"extendedReach" for Tier 4) from Prompt 5. Town-service pages must read it the
same way the area pages already do — Blackpool's gutters page reads as
project-based ("as part of larger work — get in touch"), not "your local
Blackpool gutter cleaner." Same field, one level deeper.

**Content architecture**: each page combines a reusable block (the substantive
"why this matters / what's included / our process" content already written for
the 4 existing services in Prompt 4 — genuinely doesn't change by town, a
blocked gutter is a blocked gutter anywhere) with a genuinely local module per
town: real landmarks/distance from `data/parishes.ts`, a real matched gallery
photo where `data/gallery.ts` has one (same honest "not taken in this town"
caption pattern already used on the area pages) or a generic fallback where it
doesn't, localized meta title/description, and Service + areaServed JSON-LD.
**Known limitation, accepted rather than hidden**: only ~6 of the 31 towns
currently have a real matched gallery photo — the other ~26 towns' pages fall
back to generic imagery. Expected, not a defect, but worth remembering the "real
local evidence" differentiator only applies to a minority of these 160 pages.

**URL structure**: `/{service}/{town}` nested under the existing flat service
slugs (e.g. `/gutters/preston`), not nested under `/areas/`. The existing
un-suffixed service pages (`/gutters`, etc.) stay as the Colne-area default —
Colne doesn't get a redundant `/gutters/colne` duplicate.

**Staged rollout, same discipline as the gallery work** — template built and
piloted on one town before generating all 160 pages, not a single unreviewed
one-shot generation:

### Prompt ST1 — Health-checks page + shared town template + Preston pilot
```
Two things, in order:

1. Build a real dedicated page for General Roof Health Checks at /health-checks,
   matching the depth/quality of the existing 4 service pages (gutters,
   broken-tiles, roof-leaks, chimney-repairs) — genuine "why regular checks
   matter / what's included / our process" content, not a stub. Add a proper
   services.ts entry (id health-checks, listed: true, href /health-checks).

2. Extend the shared service page template (ServicePageLayout) to accept an
   optional town parameter. When present, it should render: an H1 reading
   "{Service} in {Town}", a local intro module (distance + real landmarks from
   data/parishes.ts, same pattern already used on /areas/[slug]), copyTone-aware
   framing (read data/parishes.ts's copyTone field — "local" towns get
   same-day/quick-job framing, "extendedReach" towns get project-based framing,
   same distinction the area pages already make), a real gallery photo if
   data/gallery.ts has a matchedService+matchedTown pair for this combination
   (same honest caption pattern as the area pages), otherwise the existing
   generic service photo, a unique meta title/description, and Service +
   LocalBusiness JSON-LD with areaServed set to that specific town. The
   substantive service-explanation content stays exactly as already written —
   shared across every town for that service, not rewritten per town.

   Pilot this on ONE town only for now — Preston, since that's the town that
   surfaced the original bug. Generate all 5 services × Preston
   (/gutters/preston, /broken-tiles/preston, /roof-leaks/preston,
   /chimney-repairs/preston, /health-checks/preston) so I can review the
   template quality before it's used to generate the other 31 towns.

Don't touch /areas/[slug]'s service links yet, and don't run generateStaticParams
for every town yet — that's the next prompt, after this pilot is reviewed.
```

Once approved, **Prompt ST2** (not yet written — depends on what the pilot
review surfaces) will: generate the remaining 31 towns via generateStaticParams,
repoint every `/areas/[slug]` page's service links from the generic pages to the
correct town-specific ones, and add all 160 new URLs to the sitemap.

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

- [x] **CP2 — RESOLVED, committed (3ed39a1).** Cherry-picker-hire per-town
      landing pages, all 31, cross-linked from area pages. Details below kept
      as the historical spec.
      - **Geography: reuse the same 31 towns from data/parishes.ts, no new
        research.** All already vetted with real landmarks.
      - **Copy tone: deliberately NOT the same as roofing's Tier 4
        extendedReach split.** Cherry-picker-hire's day-rate + fuel-at-cost
        pricing already self-corrects for distance (a customer 30 miles out
        pays more fuel, it's not a fit problem the way a far-away quick gutter
        clean is) — write consistent, confident framing across all 31 towns
        ("we'll bring the truck out, fuel costs based on distance, confirmed
        at quote"), not a two-tier apologetic/confident split like roofing
        uses. This is a deliberate departure from the roofing pattern, not an
        oversight — flag it as such in the prompt so Claude Code doesn't
        "correct" it back to match roofing's approach.
      - **Architecture: a dedicated component, not the shared roofing
        townServicePage.tsx/ServicePageLayout template.** CP1 was already
        built bespoke (pricing table, certification section, its own voice)
        rather than reusing the roofing template — the town pages should
        follow that same pattern: reuse the town *data* from
        data/parishes.ts, not the roofing-specific copy templates/tone logic.
      - **URL structure**: /cherry-picker-hire/[town-slug]
      - **Cross-link from /areas/[slug]**: once these exist, the area pages'
        "trades we cover" section should also surface a link to the local
        cherry-picker-hire page, not just the 5 roofing services — consistent
        with how real offerings get surfaced there
      - **No per-town real photo evidence available** — the cherry-picker-hire
        gallery entry (CP0) has no matchedTown (multi-year accumulated
        portfolio, not tied to one location) — generic equipment/operator
        photos only, unless/until town-specific cherry-picker photos exist
      - **Duplicate-content discipline applies exactly as it did for Prompt 5**
        — genuinely localized copy per town, not spun text

- [x] **Velux — RESOLVED, committed (cb3ae40).** Full service + 31-town matrix,
      reusing the shared template as planned, since the shared town-service
      infrastructure (townServicePage.tsx from ST1/ST2) already existed and
      this service's economics resemble the core roofing services rather than
      plant hire. Details below kept as the historical spec.
      - **Geography probably doesn't need its own analysis** — unlike
        cherry-picker-hire's day-rate travel economics, Velux installation
        likely just reuses the same 31-town list and tier/copyTone logic
        already built for gutters/tiles/leaks/chimney/health-checks, rather
        than needing a fresh distance justification
      - **Real photo evidence already exists but is currently excluded** — a
        "Velux" folder sits in gallery-intake among the 16 folders deliberately
        left out of the gallery. Needs the same treatment CP0 gave
        cherry-picker-hire: add "velux" as a matchable service keyword, process
        the folder (HEIC/EXIF-sort/GPS-strip/rename/cap/WebP, using the
        now-fixed WebP-aware metadata guard), and check whether these photos
        carry town information (if they're job-specific rather than an
        accumulated portfolio like cherry-picker-hire's, per-town real photo
        evidence might actually be possible here, unlike cherry-picker-hire)
      - **Certification confirmed: no specific Velux accreditation held.**
        Copy must stay at general competence — no "Velux Certified Installer"
        or similar claim. Same discipline as everywhere else on this build:
        don't name an accreditation that isn't real.
      - **URL structure**: /velux-windows/[town], consistent with the existing
        pattern
      - services.ts needs a new entry (id velux-windows, listed: true, href
        /velux-windows). **No top-nav item** — corrected after Claude Code
        caught that my original "same as cherry-picker-hire" instruction was
        pattern-matched without re-deriving why: cherry-picker-hire needed nav
        placement as a deliberate prominence decision for a genuinely new
        business line, but Velux is listed: true, already reachable via the
        services grid, /services, the footer, and every area page's
        cross-link section. A 9th nav item adds real regression risk (the
        header's already been fixed twice for overflow/dead-zone issues) for
        zero reachability benefit.
      - **Confirmed sequencing: builds second, after CP2 (cherry-picker-hire)
        is done.** Both still wait until Prompts 8-10 (image migration, QA,
        deploy prep) finish core launch work — this stays post-launch scope.

- [x] gallery-intake/ — **resolved: created, populated, and processed (386 images
      → 13 jobs, capped to 12/job); Cherry-Picker-Hire folder now also in progress
      via Prompt CP0**
- [x] Real founding date / "years established" figure — **resolved: April
      2004, confirmed by Richard. ~22 years of trading as of the rebuild's
      2026 launch window — usable honestly in copy now.**
- [x] Business email address — **resolved: info@trustedroofrepairs.uk
      (on-domain), confirmed live by Richard.**
- [ ] Check whether trustedroofrepairscolne.co.uk (old domain, 4 variants listed in
      prepare-site.js's oldDomains array) has live redirects worth preserving —
      the current site itself was likely reached via a prior domain migration
      the current site itself was likely reached via a prior domain migration
- [x] Exact base address/postcode — **resolved: 5, The Arcade, Colne,
      Lancashire, BB8 0HX**
- [ ] **NEW: Google Business Profile listing needs updating** — Richard
      flagged the GBP address as out of date against the confirmed real
      address above. Not a Claude Code task; Richard's own GBP account.
- [x] Real logo file — **resolved: confirmed none exists, Prompt 2 designs one**
- [ ] Favicon set — none exists, part of Prompt 2's logo work
- [x] Hero photo (workman, blue hard hat) provenance — **resolved: it's stock,
      confirmed during Stage 3, background images not migrated (see the
      fake-Trustpilot-badge finding logged below)**
- [ ] **NEW: Deploy infrastructure not yet created** — the working repo has
      been local + committed throughout (this is what every commit hash in
      this log refers to), but per Richard: no private GitHub repo and no
      Vercel project exist yet for this site. Needed before any real deploy:
      (1) create a new private GitHub repo, (2) push this local repo to it,
      (3) create a new Vercel project connected to that repo, (4) set
      NEXT_PUBLIC_GA4_ID (see hard pre-deploy requirement above) and
      NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY in Vercel's production environment
      once available. Richard's own accounts — not a Claude Code task, though
      Claude Code can prep the repo (README, .gitignore checks) beforehand
      per Prompt 8's existing scope.
- [x] GSC property — **resolved: fresh domain property created and verified
      under Richard's own Google account (DNS TXT verification). Sitemap
      submission deliberately held until the rebuild is actually live.**
- [ ] Domain registrar / DNS host — still not named. Richard added the GSC
      verification TXT record somewhere, but which registrar/DNS host wasn't
      confirmed. Light-touch, not migration-critical, but still worth
      nailing down for go-live per §12.
- [x] **New GA4 property created under Richard's own account — resolved:
      Measurement ID G-MH69L5C2CR.** Replaces G-WYY6T9CCRT everywhere in
      code. Event vocabulary/logic unchanged, only the destination ID
      changes. No historical data carries over (fresh property).
- [ ] **NEXT ACTION for Claude Code: swap NEXT_PUBLIC_GA4_ID's value from
      G-WYY6T9CCRT to G-MH69L5C2CR** in .env.example (and Richard's own
      .env.local). Prompt to follow in chat.
- [ ] **HARD PRE-DEPLOY REQUIREMENT — set NEXT_PUBLIC_GA4_ID=G-MH69L5C2CR in
      Vercel's production environment.** GA4 ID is env-var-gated (correct
      fix — prevents preview/dev deploys polluting the real GA4 property),
      but this makes it opt-in: if this var isn't set at deploy time,
      Analytics.tsx returns null and production analytics goes dark with NO
      error, just silently missing data. Do not deploy without setting this.
      Not a code task — a manual Vercel dashboard step for Richard when
      connecting the project.
- [x] Real reviews — **fully resolved and verified live: 8 genuine 5-star
      reviews replacing all 3 invented testimonials, confirmed across
      homepage/reviews/area pages, AggregateRating JSON-LD in place**
- [x] Geography table — **resolved: final list confirmed (Pendle + Craven + West
      Yorkshire border + Clitheroe/Preston Tier 2/3 + Blackpool Tier 4), ready for
      Prompt 5**
- [x] **Web3Forms access key — resolved: signed up under info@trustedroofrepairs.uk,
      key generated and added to .env.local as NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY.**
- [x] GA4 tag installation — **resolved: Google's own "Test your website"
      tool confirmed the tag is correctly detected on trustedroofrepairs.uk,
      property G-MH69L5C2CR.**
- [x] Web3Forms half of the lead chain — **resolved: real test submission
      via /contact confirmed received in the Web3Forms dashboard AND the
      notification email landed correctly in info@trustedroofrepairs.uk
      with all fields intact (name, phone, postcode, service type).**
- [x] GA4 half of the lead chain — **resolved: DebugView confirmed the full
      sequence fired correctly on a real test submission — form_start →
      form_submit → page_view (/thank-you) → generate_lead →
      lead_submitted_confirmation, all in the right order.**
- [ ] Rewrite `_redirects` for the new clean-URL `/areas/[slug]` scheme (old site
      used `.html` extensions and `/locations/<town>.html`)
- [ ] **Urgent, independent of this rebuild**: get the fabricated Trustpilot badge
      and invented "20+ Years Experience" claim off the LIVE site's hero image —
      DMCC Act 2024 exposure, liability sits with the business, not the developer
- [ ] Alt text on gallery photos is auto-generated/generic — worth a real
      captioning pass once there's time, not blocking launch
- [x] Old phone number — **resolved: Stage 3 already centralised it, zero old-
      number hits confirmed site-wide, homepage reads from the same shared
      `contact` source as everything else**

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
  Prompt 2 will design. `npm audit`'s 2 moderate PostCSS advisories left unfixed
  deliberately (fixing would downgrade to Next 9.3.3) — revisit at QA stage.
  Ready for Prompt 2.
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
  **Open**: check whether the old phone number (07467 062511) made it into this
  build before the +44 7486 534 895 correction landed — verify before committing
  Stage 3.
- **{{date}}** — Client found a large batch of real jobsite photos to organize
  into a proper per-job gallery, ahead of schedule relative to the phased plan.
  Folder convention confirmed: "{Service}-{Town}" naming (e.g.
  "Chimney-Repair-Barnoldswick"), dropped at gallery-intake/ at the project root,
  auto-generated alt text accepted for now. Added Prompt 3b (scan/convert
  HEIC/sort by EXIF date/strip GPS metadata/rename/build data/gallery.ts — review
  gate before any pages are built, since renaming is destructive) and Prompt 3c
  (build /gallery hub + /gallery/[slug] job pages + image sitemap + ImageGallery
  JSON-LD). Prompts 4 and 5 updated to cross-link real matched photos onto service
  and area pages once those stages run, rather than using generic/placeholder
  imagery where real evidence exists. Site architecture and phased plan updated.
  Not yet started — waiting on client to populate gallery-intake/.
- **{{date}}** — Prompt 3b run: 386 images processed across 13 job folders.
  GPS-strip verified independently (three checks: parser, EXIF block, raw APP1
  marker bytes — write only happens after the buffer proves clean). 90 originals
  had "Rotate 90 CW" EXIF tags baked into pixels before stripping, or they'd have
  published sideways. EXIF-date sort (not filename) caught a phone counter wrap in
  one job that would have opened it on the wrong photo. All 30 folders in the
  intake were nested/zipped, not flat as assumed — 3 iCloud zips extracted with
  `unzip -j` to avoid colliding folder names; 696 Live Photo video sidecars
  correctly skipped. Only 3/30 folders matched both service and town; used
  data/locations.ts as a placeholder since data/parishes.ts doesn't exist until
  Prompt 5 — re-run matching after Prompt 5 lands (Keighley/Skipton/Clitheroe
  should resolve several nulls automatically).
  **Scope questions resolved with client**: the wide variety of work shown (
  conservatory roofs, rubber roofing, Velux, commercial re-lining, across
  Bradford/Keighley/Blackpool/Skipton/Clitheroe/Preston) is real work from the
  last year, but current focus is smaller local jobs — **decision: no new service
  pages, no repositioning; the gallery serves as capability/trust proof, shown in
  full (all 13 jobs) rather than filtered to the 4 core services.** Geography
  expanded to add Clitheroe (Tier 2) and Preston (Tier 3), plus a new **Tier 4
  "Extended Reach"** for Blackpool (~38mi) with deliberately different copy tone —
  project-based language ("we've completed work in Blackpool"), not "your local
  roofer" framing, since that would misrepresent current positioning. Repo size:
  client chose Claude Code's suggested cap of 12 images/job (sampled evenly across
  chronological order, not just the first 12) rather than keeping all 386 (201MB
  uncapped) or hand-picking 3 clean folders only. Added Prompt 3b-2 (cap + fix
  health-checks slug mismatch) before Prompt 3c runs. Alt text still
  auto-generated/generic — flagged as a future captioning pass, not blocking.
- **{{date}}** — New business line added: **Operated Cherry Picker Hire**,
  genuinely separate from the roofing-repair brand (client hires trucks from
  Smart Platforms, now offering operated hire directly). Client confirmed: full
  14-model pricing table, added to main nav (not a hidden landing page), and
  holds the required operator certification (IPAF/CSCS) — safe to state
  "qualified operator" honestly. Pricing formula (self-drive day rate ×1.2 +
  £200/day operator + fuel at cost) calculated precisely via script, not
  estimated — figures embedded directly in Prompt CP1 so Claude Code doesn't
  recompute 14 rows of arithmetic itself. Found that Smart Platforms' own
  operated-hire FAQ says most bookings are single working-day jobs — so the new
  page uses a day-rate, not a multi-day discount ladder (that model exists for
  self-drive customers, not operated hire). Real "Cherry-Picker-Hire" photo
  folder found in the earlier gallery intake — it wasn't picked up by the
  original service-keyword matching, so Prompt CP0 extends that script rather
  than building photo handling from scratch. **Note for next nav-related
  prompt**: Stage 3 already found the header overflowing at 1280px with 7 nav
  items; adding an 8th (Cherry Picker Hire) will likely need the same treatment
  revisited — flag this to Claude Code when CP1 runs, don't assume the existing
  responsive fix still holds.
- **{{date}}** — Prompt CP0 done: services.ts entry added first (id
  cherry-picker-hire, listed: false, href /cherry-picker-hire), then photos
  processed, matchedService resolves against a real entry. href safety verified
  against the actual built output (grepped for the route in rendered pages, not
  just reasoned about) — currently unreachable/safe since listed: false keeps it
  out of the service grid/footer/style-guide, but will 404 the moment either
  `listed` flips to true or Prompt 3c wires gallery job pages to service.href —
  whichever comes first, CP1 needs to land before that. Noted /gallery itself is
  in the same state already (linked in nav, route doesn't exist until 3c).
  Three follow-ups: (1) alt text fix approved — the service-only-match fallback
  currently produces "Roofing work, photo N" for this and 5 other town-less
  service-matched jobs, not a description of the actual service; changing to
  "{service label}, photo N" for service-only matches. (2) This folder spans
  2019-03-11 to 2020-12-21 across two phones — an accumulated portfolio, not one
  job, sitting oddly under the "/gallery/[slug] = one job" design. No code change;
  flagged so Prompt CP1's copy frames it as example photos of the work, not "a
  recent job." (3) Repo now 207MB of uncommitted gallery images (168 capped
  photos across 14 jobs) against a 6.1MB .git — larger than expected for
  compressed 1920px-max images, asked Claude Code to try a tighter compression
  pass and report the resulting size before any commit decision, rather than
  accepting or rejecting the number blind.
- **{{date}}** — Decided: switch gallery image output format to WebP (via
  sharp's `.webp()`, same library already in use, no new dependency) rather than
  just tightening JPEG quality — WebP is typically 25–35% smaller than JPEG at
  equivalent visual quality. Note this doesn't change what visitors download
  (next/image on Vercel already re-encodes to WebP/AVIF on the fly regardless of
  source format) — it specifically targets repo/git bloat, which was the actual
  problem. Applies to the gallery pipeline; worth considering for the legacy
  image migration (Prompt 8) too for consistency.
- **{{date}}** — WebP conversion done: 206MB (JPEG q82 baseline) → 147MB
  (WebP q75, SSIM-matched to slightly exceed the JPEG it replaced, 0.958 vs
  0.956) — a real but modest ~29% total gain, not the 30-50% WebP is often
  credited with; quality-matched WebP only beat quality-matched JPEG by ~10% in
  this measured sweep.
  **Important near-miss caught and fixed**: `exifr` cannot parse WebP at all —
  it was throwing on every WebP file, and the GPS guard's `.catch(() => null)`
  swallowed that silently, meaning every "clean: true" verification since the
  format switch would have been checking nothing, on data that's customers' home
  addresses. Rebuilt as a real RIFF-chunk walk (catches EXIF/ICCP/XMP), tested
  against deliberately dirty files rather than trusted on faith, fails closed on
  non-WebP input. Documented in the script header that any future output-format
  change requires rewriting this guard, not reusing it.
  **Discrepancy found, unresolved**: 398 total files = 386 (original 13-job set)
  + 12 (cherry-picker-hire from CP0) — strongly suggests Prompt 3b-2's
  "cap at 12/job" instruction was never actually applied to the original 13
  folders (the Keighley job is still referenced at 101 images). If confirmed,
  this is a far bigger lever on the 147MB than any further compression tuning —
  asked for confirmation before proceeding further on size.
- **{{date}}** — Confirmed: 3b-2 never ran. Re-run now applies the 12/job cap
  globally (was previously only applied to the single cherry-picker-hire folder
  via a per-slug JOB_LIMITS map; promoted to a global JOB_PHOTO_LIMIT,
  overridable via --limit). Verified the sampling logic against every real
  intake folder size (2–101 photos) — keeps first and last frame, spaces 12
  unique frames evenly. 147MB → 54MB, 400 → 143 images. health-checks id
  mapping fixed and cross-checked against services.ts (still moot, nothing
  matched it). Side finding: the "Intake: N stills" report line had been
  summing post-cap counts, silently understating the real intake size once more
  than one folder was actually being capped — fixed to count off the intake
  directly.
  **Repo storage decision, made deliberately rather than by default**: commit
  the 54MB as tracked files in the main repo, not Git LFS or external blob
  storage. WebP masters don't delta-compress either way, so LFS wouldn't
  meaningfully reduce total storage — its main benefit (fast lazy clones) isn't
  valuable at this project's scale (one person + Claude Code, no CI). 54MB is
  unremarkable for a git repo. **Trigger to revisit**: if the gallery roughly
  triples from here (plausible over a year of ongoing job photos), move to
  external storage (Vercel Blob/S3/etc.) then — written down now so this isn't
  re-litigated from scratch later. Clear to commit and proceed to Prompt 3c.
- **{{date}}** — Prompt 3c done: /gallery hub + 14 job pages, image sitemap (16
  URLs, 157 image entries), ImageGallery JSON-LD. Verified against the running
  build (every job page 200s, unknown slug 404s, 14/14 unique titles/
  descriptions, zero Review/AggregateRating anywhere) rather than just the
  source. CP1 confirmed still unblocked — matched service/town render as plain
  text chips, not links, specifically to avoid a live 404 on /cherry-picker-hire
  before CP1 builds it; grepped all rendered pages to confirm zero occurrences of
  that href. Image dimensions (width/height) added as a genuine prerequisite for
  next/image, not scope creep — 125/143 photos are portrait and would have been
  cropped to landscape tiles without them; re-encoded byte-identically, Prompt 3b's
  commit untouched. Photo layout took three attempts (fixed grid → justified flex
  rows) after screenshots caught dead zones from mixed orientations, then two
  more render-only bugs (5-per-row shrinking photos to 213px, a 1.3px overflow
  isolating one photo). Copy corrected against the project's own log: dropped the
  generic "N photos from this job" line for cherry-picker-hire (it's a 2019–2020
  portfolio, not one job, per CP0's finding) and corrected "Roofing work in
  Trawden" for the dryrods folder (damp-proofing product, not roofing).
  app/sitemap.ts and metadataBase created ahead of schedule (needed for image
  sitemap entries) — Prompt 7 updated to extend rather than recreate them.
  **Gallery scope decided**: the 16 folders matching neither service nor town
  (new towns never assessed for the geography plan — Blackburn, Burnley, Darwen —
  plus categories deliberately kept out of the site's positioning —
  conservatory, industrial, Velux, eco/rubber) stay out of the gallery for now.
  Distinguished from the earlier "show gallery in full" decision, which was about
  the 13–14 already-scoped jobs, not an open door to any folder in the intake —
  these would've expanded town and service scope without the deliberate sign-off
  every other addition (e.g. cherry-picker-hire) went through. Revisit
  individually if any becomes a real offering later. Repo finished at 58.5MB
  .git, 54MB gallery images, matching the accepted plan. Ready for Prompt 4.
- **{{date}}** — Prompt 4 done, chosen over CP1 first since the old footer was
  linking to five live 404s on every page (higher-impact than CP1's still-latent
  forward reference). /services, /gutters, /broken-tiles, /roof-leaks,
  /chimney-repairs all live at the same slugs as the current site (route group,
  no /services/ prefix) — existing backlinks survive. Sitemap at 21 URLs.
  **Confirmed: fabricated reviews exist on every service page**, not just the
  homepage — the same three placeholder names (Sarah M./Trawden, Dave T./Colne,
  "John & Mary P."/Foulridge) reused across gutters/tiles/leaks. The "John & Mary
  P." variant is worth remembering specifically — a grep for "John P." alone
  would miss it. None carried over. **Design decision**: ServicePageLayout has no
  testimonial slot at all (not empty, not flagged) — real gallery photos of that
  service fill the position instead, or the section is omitted entirely if no
  matching job exists. Deliberately different from the homepage, which does have
  a testimonial section with a visible placeholder warning (Stage 3) — both are
  intentional, not inconsistent by accident.
  Phone number now reads from a central `contact` source rather than being
  hardcoded (old site had 07467 062511 hardcoded 6x per page) — closes the open
  "check old number" TODO for these five pages specifically; homepage (Stage 3)
  still needs confirming it uses the same central source rather than its own
  hardcoded value.
  chimney-repairs page is intentionally shorter than the others (matches the live
  site) — FAQs restate the real fault/process description rather than inventing
  capabilities, no years-established figure or accreditation claim added anywhere.
  Kept the live pages' existing meta titles/descriptions rather than rewriting —
  these already rank, no reason to reset that. Fixed a card-height bug (border on
  Link, not li) that also affected the gallery hub.
  **CP1 confirmed ready** — operator certification sourced (client confirmation
  on record), ServicePageLayout available to sit alongside it, pricing figures
  already in the prompt. One live risk carried forward: adding an 8th nav item
  will likely reintroduce the 1280px header overflow Stage 3 found with seven —
  Claude Code has already seen the "Get a Quote" button clipping in screenshots,
  needs re-checking 1024–1920px when CP1 lands, not assumed fixed.
  Remaining 404s (/areas/*, /about, /contact, /faq, /reviews) are expected —
  correctly absent from the sitemap until their prompts land.
- **{{date}}** — File ownership resolved. Discovered PROJECT-REBUILD had
  quietly become the only home for Stages 3b/3c/4's engineering detail —
  docs/stage-N-*.md had stalled after Stage 2 (Stage 3, the homepage, has no doc
  at all, gap predates this fix). A blind "stop editing this file" instruction
  would have lost that detail on the next reconciled overwrite. Fixed properly:
  docs/stage-3b-gallery-pipeline.md, stage-3c-gallery-pages.md, and
  stage-4-service-pages.md written and committed first, preserving the detail
  (EXIF-guard near-miss, justified-row layout constants, the "John & Mary P."
  audit trap) that would otherwise have lived nowhere once this file's ownership
  changed. This doc's copy and the repo's copy confirmed already reconciled —
  Claude Code has saved the ownership boundary to its own memory (record
  engineering detail in docs/, only touch this file to overwrite wholesale with a
  supplied version) so it persists across sessions rather than needing
  re-establishing each time.
- **{{date}}** — CP1 done: cherry-picker-hire page live with all 14 rates,
  operator certification section, suitability-framed use cases, real photos,
  Service schema (single AggregateOffer rather than 14 individual prices —
  deliberate, since exact per-model figures excluding VAT and fuel would
  misrepresent the actual price in a rich result), in the sitemap. Resolves the
  CP0 forward reference, so service.href is now safe to cross-link from
  Prompts 4/5.
  **Nav rebuild was bigger than expected**: baselining before touching anything
  found the Stage 3 header fix hadn't actually held — it only protected the
  narrow end (hiding phone/tagline below xl), but 1366–1920px was overflowing its
  own max-w-6xl container by 80px, undetected until now. Real fix: nav trigger
  moved lg→xl (8 items need ~688px, only ~540px available at 1024px within the
  1152px-capped container — no label-shortening closes that gap, the arithmetic
  ruled it out). Tagline removed permanently, not just hidden (293px, and the
  container never gets wider regardless of viewport, so it can never return).
  Header phone link removed too — zero loss, sticky bar directly above already
  carries it. **Real, named trade-off**: 1024–1279px (iPad landscape/small
  laptops) now falls back to the mobile hamburger menu instead of full nav —
  accepted as a normal, unremarkable pattern rather than a regression. Near-miss
  caught only by measurement, not by build/types: moving the nav breakpoint to xl
  while the menu button was still lg:hidden would have shipped a dead zone at
  1024–1279 with no navigation at all, bar or button. Fixed and reverified
  1024–1920px: no overflow, nav present everywhere, CTA never clipped, menu opens
  and lists all 8 items at 1152px. Verification note worth remembering: grepping
  rendered HTML for a price (e.g. £156) can false-negative even when it's on
  screen, since React splits `£{value}` into separate text nodes around a
  comment — DOM inspection, not raw-HTML grep, is the reliable check here.
  Prompt 9 updated to specifically re-verify the 1024–1279px hamburger fallback
  rather than assume it survives everything built after this point.
- **{{date}}** — Bug found: clicking a service link from any /areas/[slug] page
  led to the generic (Colne-titled) service page, not a town-specific one —
  because Prompt 4 built one page per service, never one per service-per-town.
  Client confirmed full-scope fix: all 5 services (4 existing + new
  health-checks, previously overview-only) × all 32 towns = 160 town-service
  pages, the largest single stage of the project. URL structure /{service}/
  {town}, nested under the existing flat service slugs. Tier 4 (Blackpool)
  included in full, but resolved via existing infrastructure rather than a new
  decision — town-service pages reuse data/parishes.ts's existing copyTone field,
  so Blackpool's pages inherit the same "extendedReach/project-based" framing the
  area page already uses, not "your local roofer" framing. Content architecture:
  shared substantive service content (unchanged per town) + genuinely local
  wrapper (real landmarks/distance, matched gallery photo where one exists using
  the same honest caption pattern as the area pages, unique metadata, JSON-LD)
  — same proven pattern from Prompt 5, extended to two axes. Known, accepted
  limitation: only ~6 of 32 towns currently have a real matched gallery photo;
  the rest fall back to generic imagery. **Staged rollout** to avoid a single
  unreviewed 160-page generation: Prompt ST1 builds the health-checks page +
  shared template + pilots on Preston only (5 pages) for review before Prompt ST2
  (not yet written, depends on pilot findings) generates the remaining 31 towns,
  repoints /areas/[slug]'s service links, and updates the sitemap. Also fixed a
  section header in this doc (Go-live execution) that had been silently eaten by
  an earlier edit — worth spot-checking headers after large edits going forward,
  this is at least the second time it's happened in this doc.
- **{{date}}** — Prompt 5 done (some back-and-forth on this happened directly
  between client and Claude Code during a session-continuity gap on this side —
  reconstructing from the completion report). data/parishes.ts built with 31
  towns (not the draft's 32), genuinely researched (web-searched landmarks, real
  road distances, current post-2023 districts), generateStaticParams for all 31,
  /areas hub grouping by tier. Five corrections applied to the pre-build draft,
  all confirmed sound on review:
  1. Newchurch-in-Pendle and Goldshaw Booth merged to one page — a village and
     its containing parish aren't two places, was listed twice in error
  2. Preston moved to Tier 4 (~28mi measured, not the draft's 12–20mi estimate;
     only known work there is the out-of-scope industrial category) — same
     extendedReach copyTone as Blackpool, **Tier 4 is now 2 towns, not 1**
  3. **Craven/Pendle county correction** — Earby, Barnoldswick, Kelbrook and
     Sough, Salterforth, and Bracewell and Brogden are Pendle, Lancashire, not
     Craven, North Yorkshire as the draft had them; only Skipton, Gargrave, and
     Cross Hills genuinely are North Yorkshire. Page titles corrected to say
     West/North Yorkshire only where actually true. Same category of error as
     the original West Yorkshire mix-up that started this whole geography
     workstream — caught before going live this time
  4. Haworth and Bracewell's civil parishes were abolished/reorganized April
     2023 — current parish names used, not the stale ones
  5. Per-town real measured distance shown instead of tier mileage bands, since
     #2 proved a third of the bands were wrong
  copyTone is derived from tier programmatically, not stored per-entry — a Tier
  4 town structurally cannot be given local-roofer copy by mistake.
  **Gallery re-match caught two real risks before they shipped**: naive
  re-matching against the expanded town list would have (a) mislabeled a Colne
  job as Keighley work via a street-name collision
  (VeluxWindowsKeighleyRdColne — "Keighley Rd" isn't the town) and (b) silently
  un-done the "leave the 16 excluded folders out" decision by auto-matching 5 of
  them against the newly real town list. Fixed: corrected the street-name
  matching, added an explicit EXCLUDED_JOBS opt-out that survives future
  re-matching regardless of how the matching logic evolves. Net result: exactly
  2 legitimate nulls resolved, images byte-identical, nothing else changed.
  Also self-caught during review: first-draft Tier 4 copy for Blackpool named
  specific local landmarks (Blackpool Tower, Pleasure Beach) in a chatty
  same-day tone — exactly the fake-local framing the copyTone distinction exists
  to prevent. Fixed before this report.
  §11c's page-count math updated: 5 services × 31 towns = 155 town-service
  pages, not 160. This doc's original geography table (§0) is now formally
  superseded — data/parishes.ts is the authoritative source going forward.
  Nothing committed yet — pending this sign-off.
- **{{date}}** — Prompt ST1 (pilot) done. /health-checks built with content
  strictly sourced from the client's own already-published sentences (the
  broken-tiles page's health-check mention, the services-grid card) — no
  invented years-established figure, insurance claim, or rating, same standard
  as everywhere else. ServicePageLayout extended with optional town param,
  verified byte-identical with no town supplied (real regression check, not
  assumed). Town mode adds H1/breadcrumb/copyTone-aware local intro/matched
  gallery photo or generic fallback/Service+RoofingContractor JSON-LD with
  areaServed — deliberately no review/aggregateRating, same as the area pages.
  Pilot scope deliberately narrow: pilotTownSlugs = ["preston"] as a one-line
  swap point for the next prompt, dynamicParams = false so only /preston exists
  per service, everything else 404s on purpose. Side note, no code change: the
  area pages' health-checks link auto-resolved once href went non-null (href ??
  "/services" fallback) — flagged rather than silently left unremarked even
  though nothing broke. Preston pages correctly not yet in sitemap (pending
  scale-up). **Pending real review**: Preston's extendedReach copy needs eyes on
  the actual render before approving the template — the honesty ("not somewhere
  we'd come out to for a small one-off job") is right in principle but risks
  reading as discouraging contact entirely rather than leaving the door open for
  the bigger combined work Tier 4 exists for; this is a tone call that needs the
  rendered page, not just the summary.
- **{{date}}** — Client reviewed all 5 Preston pages directly (by URL, not via
  the still-stale /areas/preston links, which correctly aren't repointed yet)
  and approved — extendedReach tone, health-checks content, and template
  quality all signed off. Template confirmed ready to scale. Prompt ST2 sent:
  generate the remaining 30 towns, repoint /areas/[slug]'s service links (fixing
  the original bug), add all new URLs to the sitemap.
- **{{date}}** — ST2 done, §11c closed out. All 31 towns × 5 services = 155
  pages generated and confirmed on disk. Original bug fixed and verified
  directly (/areas/skipton's 5 service links now resolve to /gutters/skipton
  etc., not the generic pages). Sitemap correctly cross-products
  listedServices × parishes, not all services — cherry-picker-hire (has an
  href, no /[town] route) deliberately excluded rather than generating 31 dead
  URLs; 155 town-service + existing URLs = 210 total. Tone logic spot-checked
  across real tier variety from rendered HTML, not source: Colne (home-town
  framing), Nelson (Tier 1 local), Skipton (Tier 2), Keighley (Tier 3) all read
  local/same-day; Preston and **Blackpool both confirmed extendedReach**
  (identical project-based framing, landmarks correctly omitted, "find someone
  on your doorstep" line present on both) — the specific thing asked to be
  verified beyond the pilot town, confirmed holding. CTA copy correctly varies
  by copyTone ("Need gutters in Nelson?" vs "Got gutters planned in
  Blackpool?"). Health-checks content (signed off in ST1) confirmed flowing
  correctly through the extendedReach template on Blackpool, not just the local
  template — good sign the template generalized rather than being tuned to
  Preston specifically. Zero review/aggregateRating JSON-LD anywhere in the new
  155 pages, per the standing CLAUDE.md rule. pilotTownSlugs renamed to
  townSlugs (approved, no external callers). **This is the largest stage of the
  project, now fully complete.** Site has grown from ~40 to ~210 sitemap URLs.
  Not yet committed at time of this report.
  **Now unblocked, not yet scheduled**: the earlier-logged TODO for
  per-town cherry-picker-hire landing pages was blocked on /areas/[slug] and
  /cherry-picker-hire both existing — both now do. Worth a real decision on
  when (or whether) to tackle it, given how much bigger the site already is;
  not urgent, just no longer technically blocked.
- **{{date}}** — Decided: defer cherry-picker-hire per-town pages until after
  Prompts 6–10 ship a working, deployed site — finishing core launch
  infrastructure (working form, SEO fundamentals, QA, deploy) takes priority
  over growing content surface further on an unlaunched site. Prompt 6 sent
  next.
- **{{date}}** — Prompt 6 done: /contact built (hero, 3 contact-method cards,
  form, "what happens next" sidebar, service-area list, embedded map, CTA band),
  LocalBusiness + ContactPage + BreadcrumbList JSON-LD, zero review/
  aggregateRating verified in rendered HTML. Form has real validation
  (required + format checks, focus-first-error, aria-invalid/aria-describedby),
  honeypot, Web3Forms fetch submit, routes to /thank-you (noindex) on success
  which fires generate_lead — closes the Netlify→Web3Forms swap properly rather
  than just replacing the submit target. Full analytics.js vocabulary ported
  verbatim onto G-WYY6T9CCRT (click_call/whatsapp/email/cta/outbound,
  form_submit, scroll_depth 50/90, generate_lead), mounted once in root layout.
  **Real catch**: the old site was a traditional MPA, so page_view and scroll
  listeners fired fresh on every full page load for free; this Next.js app is
  effectively an SPA after first load, so both needed to be manually re-fired/
  re-armed on client-side navigation or they'd have silently under-counted
  after a visitor's first click — not a hypothetical, would have quietly
  degraded analytics data quality with no error to notice. Phone number
  decision confirmed correct: 07486 534895 used throughout (matches
  design-tokens.ts and the WhatsApp number), old 07467 062511 fully retired.
  Web3Forms key not hardcoded (reads NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY from
  env) — action item for Richard to register the key under the confirmed-live
  email and add to .env.local; GA4 DebugView verification with a real test lead
  also pending before treating this as fully done. Stage doc to follow per
  convention.
- **{{date}}** — docs/stage-6-contact-analytics.md written, following house
  style. Web3Forms key + GA4 verification correctly recorded as pending on
  Richard, not open code blockers. No new memory entry added — both durable
  facts worth keeping (email live as of this date, phone standardization)
  already recorded in code comments and this doc, judged redundant to also
  memory-store. Prompt 6 fully closed pending Richard's two action items.
- **{{date}}** — Gap found before handing over Prompt 7: 3 of 8 main nav items
  (Reviews, FAQ, About) have been live 404s since Stage 3 — nav links existed,
  no prompt ever built the pages. Same category of bug as the original service
  ×town issue, different location. Added Prompt 6b to fix all three, each with
  different constraints: FAQ from already-established facts only; Reviews using
  the exact same placeholder-with-warning treatment as the homepage (same data
  source, not a drifted second state); About explicitly warned against
  inventing a founding date or years-established figure — the oldest unresolved
  TODO in this project, and an About page is exactly where that temptation
  would surface. Prompt 7 updated to do a real sitemap audit rather than assume
  its Prompt 3c origin still covers everything after 5 more prompts' worth of
  routes were added on top of it.
- **{{date}}** — Real reviews received: 8 genuine 5-star customer reviews from
  an old GBP listing (currently being updated as a separate, related task —
  not blocking this). Confirmed complete set, not filtered from a larger mixed
  pool, so AggregateRating (5.0, count 8) will be accurate. Two reviews had only
  relative dates ("38/33 weeks ago") — computed against today (2026-07-16) as
  approximately 2025-10-23 and 2025-11-27, to be stored as approximate, not
  false-precision exact dates.
  **Important finding, documented so it isn't rediscovered as a bug later**:
  confirmed via search that Google has not displayed star rich-result snippets
  for "self-serving" reviews (reviews about entity A hosted on entity A's own
  site, LocalBusiness/Organization schema) since a 2019 policy change, still in
  force. Adding genuine Review/AggregateRating JSON-LD to this site's own
  LocalBusiness schema is still worth doing (real content, satisfies Google's
  requirement that marked-up review content be visibly present on the page,
  may inform AI Overview context) but will NOT produce visible star ratings in
  Google Search results next to this site's listing — that only comes from the
  Google Business Profile itself. Sent to Claude Code to implement with this
  documented in code/docs so a future person doesn't waste time debugging why
  stars aren't appearing in search. Not linking to the old GBP listing from the
  site yet, since it's being updated separately.
- **{{date}}** — Prompt 6b done (report arrived after RV1 was sent, but reflects
  work correctly built against the placeholder-review state, before RV1 lands —
  normal sequencing, not a conflict). All 3 dead nav links (Reviews, FAQ, About)
  fixed. /reviews extracted the placeholder warning into a shared
  PlaceholderReviewsNotice used by both /reviews and the homepage TrustSection —
  one copy of the content, can't drift into two states, and RV1 flipping the
  flag will update both automatically. No Review/AggregateRating JSON-LD while
  placeholder, confirmed absent in built HTML. /faq: 8 questions, each answer a
  single string feeding both the on-page <details> and FAQPage JSON-LD (same
  no-drift pattern) — the "no minimum job" answer specifically scoped to local
  towns so it doesn't contradict Tier 4's extendedReach framing, a real
  cross-page consistency catch. /about: explicitly declines the founding-date/
  years/insurance/accreditation claims rather than omitting them silently,
  reuses PromiseSection (single source), and flags the cherry-picker IPAF/CSCS
  certification as service-specific, not a general roofing accreditation.
  Side effect: the footer's long-broken /about and /faq links now resolve too.
  Decided: leave /reviews indexed despite the placeholder state — honest,
  discloses clearly, no fake schema, and RV1 is already in flight to replace it
  shortly anyway, not worth a temporary de-index cycle for that short a window.
- **{{date}}** — Stage 7 (SEO infrastructure) reported done: lib/seo.ts
  buildMetadata spine (canonical/OG/Twitter across every page via shared
  helper), defaultShareImage using a real jobsite photo not a branded claims
  card, businessJsonLd with the real Prompt-2 logo (fixing the old jobsite-
  photo-as-logo bug), robots.ts, manifest.ts wiring the Prompt-2 icon set,
  contact's duplicate LocalBusiness collapsed to an @id reference. Sitemap
  audited against the real route tree, 214 URLs, style-guide/thank-you
  correctly excluded. **Two open items before this is signed off**: (1) report
  shows zero review/aggregateRating markup anywhere, meaning reviewsArePlaceholder
  is apparently still true — need to confirm whether RV1 (real reviews) actually
  ran, since the last instruction was to run it if it hadn't; (2) areaServed is
  hardcoded to Tier 1+2 (19 towns), which predates the finalized 4-tier
  copyTone system from Prompts 5/ST1/ST2 — Tier 3 also uses copyTone "local"
  (same routine-coverage claim as 1+2), so the schema is narrower than what the
  Tier 3 town pages themselves assert. Recommended fix: drive areaServed from
  copyTone === "local" (all of Tiers 1–3) rather than a hardcoded tier cutoff,
  keeping only Tier 4 (extendedReach) excluded — consistent with what those
  pages actually claim about themselves.
- **{{date}}** — RV1 confirmed run and done. All 3 invented testimonials
  removed, 8 real reviews live, reviewsArePlaceholder = false. Improved on the
  original instruction: the 2 relative-age reviews stored to month precision
  ("2025-10"/"2025-11") rather than the false-exact-day dates I'd computed —
  more honest given "weeks ago" was never day-precise. No per-review location
  invented (Prestwich stays inside the customer's own quote text, not
  structured metadata). Verified across homepage/reviews/areas-nelson — zero
  placeholder notices, consistent everywhere. AggregateRating (5.0/8) + review
  array added to the site-wide business node only, not duplicated onto the 31
  town nodes (shared @id) — avoids spammy repetition. No-stars caveat
  documented in code + stage doc as instructed. **Real catch**: the area-page
  review section had a town-filter left over from the placeholder system; real
  reviews aren't town-tagged, so this was removed rather than silently
  producing empty/broken sections — changed to an honest generic "What our
  customers say" heading. CLAUDE.md §1 (invented testimonials) to be marked
  resolved; §2 (fabricated hero trust claims on the LIVE site) confirmed still
  open — re-flagged directly to Richard as still needing real-world action,
  independent of and more urgent than this rebuild. Stage 7's areaServed/
  copyTone fix status unconfirmed by this report — asked separately.
- **{{date}}** — CLAUDE.md §1 marked resolved (with a was/now record), §2 left
  open as still-live/still-urgent, correctly untouched since it's outside this
  rebuild's scope. **Direct confirmation the areaServed fix had genuinely not
  landed** despite the two prior reports covering the reviews work — lib/seo.ts
  was still on the hardcoded Tier 1+2 cutoff (19 towns). Now actually applied:
  driven from parishes.filter(copyTone === "local") instead, matching the same
  split the area/town pages already use. **New count discrepancy found in this
  report itself**: claims "29 towns" (Tiers 1-3) while also saying "excludes
  only the 3 Tier-4 towns" — 29+3=32, not the confirmed 31-town total, and
  Tier 4 should be 2 (Blackpool, Preston) per Prompt 5's correction, not 3.
  Asked for direct verification (actual computed array length in the running
  app) rather than trusting the prose math, consistent with the same discipline
  Claude Code itself just modeled by refusing to assume the earlier fix had
  landed. docs/stage-7-seo.md to be updated to match the corrected code.
- **{{date}}** — Confirmed against live computed data, not prose: 29 + 2 = 31.
  areaServed correctly excludes exactly 2 Tier 4 towns (Blackpool, Preston),
  includes 29 (copyTone === "local", Tiers 1-3). docs/stage-7-seo.md's stale
  "19 towns" references (from the pre-copyTone-fix version) corrected in two
  places; the placeholder-era "no review/aggregateRating" verification line
  kept as accurate Stage-7-in-time history with a pointer to Stage 8 where it
  changed, rather than deleted. Sitemap's separate "31 towns" figure confirmed
  correct and intentionally different in scope (all towns, for indexability)
  from areaServed's 29 (excludes Tier 4, for accurate service-area claims) —
  no conflict, two different purposes. **Stage 7 (SEO infrastructure) is now
  genuinely, fully complete** — both open items (RV1 live, areaServed/copyTone
  fix) confirmed with real verification, not assumed from prose. Ready for
  Prompt 8.
- **{{date}}** — Session gap; requested a real filesystem/git audit rather than
  trusting memory of where things stood. Findings, corrected against reality:
  **(1) Prompt 8 (image migration) genuinely never ran** — only a Stage 3
  stopgap exists (7 of 11 non-background reference photos copied raw, no
  resize/WebP/pipeline; scripts/process-legacy-images.ts absent). 4 photos
  entirely unmigrated: photo-flat-roof-renovation-liquid-coating.webp,
  photo-moss-clear-moss-removal-before-after.jpg, photo-single-garage-roof-
  kit.jpg, photo-stone-chimney-stack-slate-roof.jpg. **(2) Naming collision
  identified, not a real conflict**: this doc's "Prompt 8" (images) and the
  repo's docs/stage-rv1-real-reviews.md (= RV1 in this doc's terms, renamed
  from stage-8-real-reviews.md to resolve the collision) are two
  different numbering systems that happened to collide — rename the repo doc
  to avoid future confusion. **(3) The urgent finding: HEAD is still at commit
  9cb6816 "Stage 5."** Everything from Prompt 6 onward — contact form +
  analytics (6), About/FAQ/Reviews (6b), all SEO infrastructure including the
  hard-won areaServed fix (7), and the real-reviews replacement (RV1/"stage-8")
  — is uncommitted in the working tree. 20 modified tracked files, plus
  untracked route dirs (about/, contact/, faq/, reviews/, thank-you/),
  manifest.ts, robots.ts, analytics/contact/reviews components, lib/
  analytics.ts, lib/seo.ts, .env.example, and 4 stage docs. **This is a real
  loss risk, not just housekeeping — prioritised over continuing to Prompt 8.**
  CP1 (cherry-picker-hire) confirmed already committed pre-Stage-5, not part of
  this at-risk set. **(4) Prompts 9 and 10 confirmed not started** — no
  app/not-found.tsx, README still the create-next-app default, next.config.ts
  still the empty scaffold stub. .env.example exists only as a Stage 6 side
  effect, not deliberate Prompt 10 work.
  **Corrected sequencing**: commit everything now (logical per-stage commits,
  matching how Stages 1-5 were already committed individually, not one blob)
  before anything else — then rename the colliding stage doc — then run the
  real Prompt 8 — then 9 — then 10. Also noting for future practice: this doc
  tracks work as *reported*, which isn't the same as work *safely committed* —
  worth an occasional git-status reality check like this one, not just trusting
  completion reports.
- **{{date}}** — Loss risk resolved. Six commits, in stage order, each matching
  its own stage doc: Stage 6 (9fb81e4), Stage 6b (e575aa5), Stage 7 (603affc),
  Stage 8/RV1 (48688f1), plus the log-sync commit and the stage-8→stage-rv1
  rename commit. 5 files with cross-stage hunks (app/layout.tsx, sitemap.ts,
  areas/[slug]/page.tsx, TrustSection.tsx, lib/seo.ts) split at the hunk level
  via git apply --cached — index-only, never touched the working tree, so the
  actual work was never at risk during the split. Two honest calls flagged
  rather than papered over: /reviews/page.tsx (a new file) carries its final
  Stage 8 copy within the Stage 6b commit, since splitting it would have meant
  inventing an intermediate version that never existed; lib/seo.ts's Stage 8
  change was purely additive so that one split cleanly, by contrast. Known,
  accepted trade-off: commits 6/6b/7 don't independently build (later-stage
  forward-references, e.g. Stage 6's contact page importing Stage 7's
  buildMetadata) — only the final tree does, which is the validated state.
  Reconstructing independently-buildable intermediates would have required
  fabricating file versions that never existed — worse than the trade-off
  itself. Stale docs/stage-8-real-reviews.md reference in this doc (line ~1757)
  fixed to point at the renamed stage-rv1-real-reviews.md. **All previously
  at-risk work now safely committed. Clear to proceed to Prompt 8.**
- **{{date}}** — Prompt 8 (image migration) genuinely done. Shared WebP
  metadata guard extracted to scripts/lib/webp-metadata.ts, imported by both
  the gallery and legacy pipelines instead of risking a second implementation —
  gallery pipeline confirmed unchanged via dry-run (14 folders, 143 images).
  process-legacy-images.ts: rotate → resize max 1920 (never upscales) →
  webp q75/effort6 (matches gallery pipeline settings) → shared guard before
  disk write. Deliberately skips the gallery pipeline's "drop no-EXIF files"
  rule — that guards against unattributable downloads, but these 11 are already
  vetted as the business's own via data/photos.ts, so no-EXIF is expected here,
  not suspicious. All 11 non-background images migrated, 7 raw stopgap copies
  removed by the script itself, 4 previously-missing photos now present
  (photo-flat-roof-renovation-liquid-coating, photo-moss-clear-moss-removal-
  before-after, photo-single-garage-roof-kit, photo-stone-chimney-stack-slate-
  roof). Independently verified metadata-free by walking RIFF chunks directly,
  not trusting the script's own guard. 1385kB → 933kB. data/photos.ts
  repointed, pending-note replaced. Build passes, and next/image's hard-fail on
  missing static imports serves as proof every repointed path resolves.
  **Good catch**: my original Prompt 8 wording incorrectly said to wire these
  into service pages and the gallery page — those already have their own real
  per-town/per-service evidence system via data/gallery.ts, and forcing legacy
  photos in would have undercut it. Correctly declined, left alone. The 4
  newly-available photos aren't placed anywhere yet — deliberately left as an
  open content decision rather than unilaterally added to the Trust grid;
  revisit later if wanted, not blocking.
  **Corrected a misunderstanding**: docs/stage-*.md files are Claude Code's own
  autonomous technical record (every prior stage doc was written this way) —
  only this file is chat-owned. Asked for docs/stage-8-image-migration.md,
  which also resolves the earlier stage-8 naming collision properly by having
  "stage-8" finally refer to the actual Prompt 8 content.
- **{{date}}** — Planned both deferred stages properly before writing prompts,
  per client request (waiting on the Prompt 8/9 summary before sending
  anything). Three decisions confirmed: (1) cherry-picker-hire reuses the same
  31 towns, no new geography research; (2) no real Velux-specific
  certification held, copy stays general-competence-only; (3) build order is
  cherry-picker-hire (CP2) first, then Velux. Key architectural distinction
  drawn: Velux is shaped like the existing 5 roofing services (reuse
  townServicePage.tsx/ServicePageLayout directly, reuse the 31-town copyTone
  logic as-is), while cherry-picker-hire is NOT (day-rate + fuel-at-cost
  pricing self-corrects for distance, so it deliberately does NOT get
  roofing's two-tier local/extendedReach apologetic framing — flagged
  explicitly as a deliberate departure so it doesn't get "corrected" back to
  match roofing's pattern when built). Cherry-picker-hire gets its own
  dedicated component, consistent with how CP1 itself was built bespoke
  rather than shoehorned into the roofing template. Both TODO entries updated
  with finalized decisions, ready to become real prompts once Prompt 8/9 wrap
  up. Nothing sent to Claude Code yet.
- **{{date}}** — Stages 8 and 9 committed (15a5442+1679a57, 775651b).
  Stage 9 (QA) found and fixed two real defects: duplicate <title> between
  /gutters and /gutters/colne (Colne is the home town, hub and town-specific
  titles collided) — now 218/218 unique; CtaBand contrast at 4.23:1, under AA,
  fixed to ~5.45:1 via text-brand-50, Lighthouse color-contrast now passes.
  app/not-found.tsx built (branded 404, full nav, noindex). 214 internal links
  resolve, no horizontal overflow 360-1920px, 8 real reviews + AggregateRating
  5.0/8 confirmed rendering, areaServed's 29-town scope confirmed correct,
  1024-1279px hamburger fallback confirmed working with all 8 items. Lighthouse
  SEO 100, Best Practices 93-100, Accessibility 96. Two residual a11y items
  (desktop-only target-size, a label-in-name false positive) deliberately
  reviewed and accepted rather than risk re-touching the already
  multiple-times-debugged header — reasoning in the stage doc, not just
  skipped. GA beacon console "error" attributed to sandbox environment, not a
  real bug — worth a sanity check once actually deployed to confirm.
  **Open question, not yet resolved**: report says 217/218 unique meta
  descriptions — one duplicate remains, not called out as found-or-fixed like
  the title issue was. Asked which page and whether it shares the title
  issue's root cause (likely /gutters vs /gutters/colne again) before treating
  Stage 9 as fully closed.
- **{{date}}** — Resolved: not a duplicate, a genuine ambiguity in the "217/218"
  wording. Verified against all 218 prerendered files: 0 duplicate description
  groups, 1 page with no description at all — Next's internal _global-error
  fallback (500 boundary), not a real content page. Not in sitemap, not
  linked anywhere, only ever serves on HTTP 500 which is its own non-indexing
  signal — correctly left as-is, unrelated to the /gutters-vs-colne title
  issue. Agreed to add noindex + description anyway as cheap belt-and-braces
  hardening (non-blocking), and to tighten docs/stage-9-qa.md's wording so
  "217/218" can't misread as a collision again. **Stage 9 fully closed. Clear
  for Prompt 10.**
- **{{date}}** — Client decision: CP2 (cherry-picker-hire town pages) and
  Velux move from post-launch backlog to pre-launch scope — wants both fully
  built and linked before going live, not after. Prompt 10 unaffected (doesn't
  actually deploy), but the real "connect to Vercel" step now waits on both.
  CP2 prompt written from the already-locked planning decisions, plus one new
  design call: town pages get a short pricing teaser + link back to
  /cherry-picker-hire for the full 14-model table, not the whole table
  repeated 31 times — avoids duplicating a large content block across every
  town page, same duplicate-content discipline applied everywhere else.
- **{{date}}** — Prompt 10 done. README.md was the only genuine gap (still the
  create-next-app default) — replaced with a real one: stack, prerequisites,
  setup, env-var table, scripts, images note, Vercel connect steps. Everything
  else was already correctly in place and verified, not assumed: Web3Forms key
  and GA4 ID both read from env vars (no hardcoded values found on a full-tree
  grep), graceful fallback confirmed, .env.example well-documented,
  .gitignore correctly excludes real values. **Deliberately did not add
  images.domains** — it's deprecated in this Next version (superseded by
  remotePatterns, per AGENTS.md's deprecation guidance) and nothing needs it
  anyway (every next/image source is local since Stage 8's WebP migration;
  the only remote URLs — Google Maps iframe, analytics script — aren't
  next/image sources). Reasoning documented in next.config.ts itself and the
  README's Images section, pointing to remotePatterns as the correct future
  approach if a remote source is ever added. **Prompts 1-10 all complete.**
  Remaining before actual deploy: CP2 (sent, awaiting report), then Velux —
  both now pre-launch per the sequencing change, then connect to Vercel.
- **{{date}}** — CP2 done: dedicated cherryPickerTownPage.tsx (not the roofing
  template), 31 static pages at /cherry-picker-hire/[town-slug]. Localized
  intro uses a genuine 3-way placeSentence (home town/over the Yorkshire
  border/rest of Lancashire), Colne special-cased to avoid an "about 0 miles"
  absurdity. Confident framing confirmed consistent across all 31 (Blackpool
  reads the same as Colne, no apologetic split). Pricing teaser links back to
  the full table rather than duplicating it. Schema kept out of the
  RoofingContractor spine as required. Area pages now cross-link via a new
  "Also from us" block below the roofing five. Sitemap +31, enumerated
  separately from the roofing cross-product. tsc/eslint/build clean, spot-
  checked across Colne/Haworth/Blackpool/Laneshaw Bridge. **Open**: reported
  255 static pages vs the expected 218+31=249 — asked for reconciliation
  (likely just non-content routes like robots.txt/sitemap.xml/manifest/
  favicon/not-found counted in Next's raw build output but not Stage 9's
  content-page count, not assumed without confirming).
- **{{date}}** — Reconciliation confirmed correct (was asset routes:
  sitemap.xml/robots.txt/manifest/icon/apple-icon/favicon, not HTML —
  content-HTML went 218→249, exactly +31, no real discrepancy). CP2 committed
  (3ed39a1). **Velux done and committed (cb3ae40)**: reused the shared
  template + 31-town copyTone logic directly, the deliberate opposite of CP2's
  bespoke build. Copy written from scratch, general-competence only, with an
  unprompted FAQ addition disclosing other roof-window brands are also fitted
  — keeps "Velux" honest as a search term rather than implying brand
  exclusivity, good instinct. Real evidence wired: the
  velux-windows-keighley-rd-colne job correctly resolved to matchedTown:
  colne — this is the exact job that was flagged as a street-name collision
  risk back at Prompt 5 (Keighley Road in Colne vs the town of Keighley);
  seeing it resolve correctly now confirms that fix has held under real use.
  New 6th accent colour (cedar #6f5334) properly integrated across theme/TS/
  Card.tsx accent maps, contrast-checked, ServicesGrid reflowed for 6 items.
  Confirmed the "should come free" prediction from planning was correct —
  sitemap/footer/services/home-grid/area cross-links all picked up the new
  service automatically via listedServices, no edits needed. Proactively
  checked for the Stage-9-style duplicate-title trap this time rather than
  waiting to be caught — 281/281 distinct, confirmed. No nav item, per the
  corrected decision. Numbers all reconcile cleanly: 287 routes (+32 = 31
  towns + 1 base), 281 HTML files (249+32). **Both CP2 and Velux fully done.
  All content work for pre-launch scope is complete.**
  Left open: 3 unrelated uncommitted files (.env.example, lib/analytics.ts,
  next.config.ts) — asked Claude Code to explain what's actually in those
  diffs before deciding whether to commit or discard, rather than leaving
  them dangling the way the Stage 6-8 backlog once did.
- **{{date}}** — All 3 files confirmed meaningful, not stale. lib/analytics.ts
  + .env.example: GA4 ID moved from hardcoded G-WYY6T9CCRT to
  process.env.NEXT_PUBLIC_GA4_ID — genuine bug fix (prevents Vercel previews/
  local dev from polluting the real GA4 property, since Analytics.tsx
  correctly returns null when unset). **Real risk surfaced**: this makes
  production analytics silently dependent on the Vercel env var actually
  being set — no error if missed, just no data. Added as a hard pre-deploy
  TODO rather than just a commit-message note, since the site hasn't been
  connected to Vercel yet and this is a manual step easy to forget between
  now and whenever that happens. next.config.ts: pure comment, documents why
  the config stays empty — kept for future-proofing value despite zero
  behavioural change. Commit plan: analytics/env as one logical commit with
  the Vercel caveat noted in the body, next.config.ts folded in or separate
  per Claude Code's judgment. PROJECT-REBUILD's 210 uncommitted lines
  confirmed as staleness (behind since the f5f5bf4 sync, not active editing) —
  instructed to overwrite wholesale with the current version and commit,
  per the standing rule.
- **{{date}}** — Full SEO audit run pre-launch (7 specialist agents + on-page,
  277 URLs crawled). Score 69/100. Independently validated several prior
  decisions: self-serving-reviews finding (no star snippets, structural not a
  defect — matches the research done at RV1), month-precision review dates
  (valid, deliberate), honest SAB address modeling, DMCC compliance PASS on
  the rebuild itself (§2's live-site issue independently re-confirmed as the
  most urgent item overall, ranking above everything in this audit).
  **New nuance, same shape as the review-snippet finding**: FAQPage schema
  stopped producing Google rich results for commercial sites since Aug 2023 —
  still worth adding for AI/LLM citation value, but don't expect SERP visual
  changes from it.
  **Most important finding, needs a real decision before launch**: 217
  service×town pages measured at ~93% word-for-word duplicate (7% unique per
  town), area pages ~79% — textbook thin/doorway-page shape regardless of
  honesty. Self-critique: when the service×town architecture was approved
  (§11c), the honesty of shared content was weighed but the algorithmic
  thin-content risk wasn't weighed explicitly enough — those are different
  questions, and this audit is right to separate them. **Recommended (not yet
  decided) hybrid fix**: expand real per-town content for Tiers 1-2 (19 towns,
  the actual regularly-served market) using the underused parishes.ts
  landmark/district data; noindex/canonical-to-hub Tiers 3-4 (12 towns,
  lower real value) rather than expanding content that doesn't reflect real
  business reach — keeps them functional/reachable, just out of the index,
  with /areas/{town} (less duplicated at 79%) carrying the local-presence
  signal instead. Open question asked: does the audit's 217-page duplication
  figure bundle in cherry-picker-hire's 31 bespoke-built CP2 pages, which may
  score meaningfully better on uniqueness than the 186 roofing-template pages
  — affects how much of this is really a 186-page problem vs 217.
  Other critical/high findings: conflicting @id schema node (different phone
  formats redeclared per-page across 155+ pages instead of referencing the
  canonical business node — real NAP-consistency problem, flagged
  independently by 3 audit agents); base service pages (the flagship,
  most-likely-to-rank pages) emit no Service/BreadcrumbList schema at all
  (gated on town existing); no named practitioner anywhere (E-E-A-T ~52,
  expertise 40/authority 30) — Richard appears only inside review quotes.
  **Approved as one batch, no real judgment call needed**: un-gate base
  service page schema, fix the @id conflict, add FAQPage JSON-LD from
  existing content.faqs (~190 pages), add security headers, add missing
  /services h1, track the mailto click.
  **Needs Richard's input, not a technical decision**: naming him on /about
  with a real photo and honestly-stated (not invented) experience.
  Two lower-priority items connect to already-open TODOs, not new problems:
  email domain mismatch (trustedroofrepairscolne.co.uk vs
  trustedroofrepairs.uk — same old-domain question open since Stage 1) and
  geo precision (blocked on the still-missing exact address).
  Full audit (FULL-AUDIT-REPORT.md, ACTION-PLAN.md) to move into docs/ as
  Claude Code's own technical record. PDF generation held off unless
  specifically wanted for client sharing.
- **{{date}}** — Confirmed: the audit's "217 pages" was a miscount lumping
  CP2 (cherry-picker-hire) in with the roofing template. Real picture: 186
  roofing-template pages (6 services × 31 towns, ~93% identical, only H1/
  ~50-word intro/CTA vary) are the actual duplication problem, plus the 31
  area pages at ~79%. CP2's 31 pages are architecturally separate
  (cherryPickerTownPage.tsx, not ServicePageLayout) and score meaningfully
  better — ~150-word bespoke per-town intro (landmarks, road distance,
  3-way placeSentence split) vs the roofing template's ~50 words. **CP2 is
  now the concrete reference standard for what adequate per-town uniqueness
  looks like when C1 gets fixed** — not swept into the same noindex/expand
  decision. Approved batch shipped and verified against the running app, not
  just the diff: C2 (base service pages confirmed emitting a real Service
  node), C3 (@id conflict fixed — single business node, telephone normalized
  to +447486534895 everywhere, the display-format duplicate gone — resolves
  the NAP-consistency problem 3 audit agents flagged independently), FAQPage
  JSON-LD (confirmed present on base+186 town pages, correctly absent on area
  pages which don't have that content), security headers (confirmed present
  in actual response headers), /services h1 (confirmed exactly one renders).
  HSTS/CSP deliberately deferred rather than guessing a CSP that could break
  Maps/gtag on launch day. Mailto tracking: confirmed already working via the
  href-based listener, not the audit's suggested data-track attribute (which
  would have been dead code since the listener doesn't read that attribute
  for email) — correctly left alone rather than adding a no-op.
- **{{date}}** — C1 (the audit's top finding) fully resolved and verified.
  114 Tier 1-2 pages expanded to genuinely bespoke ~130-160 word per-town
  intros (districtSentence helper mirroring the area pages, built from real
  parishes.ts landmark/distance/district data) — matches CP2's proven
  benchmark, confirmed varied by town and service noun, not templated. 72
  Tier 3-4 pages correctly noindexed with canonical pointing to their
  /areas/{town} hub instead, left at their original short word count
  (correctly not expanded, since they're being deindexed rather than
  competed on). Sitemap dropped 277→205, exactly -72. Zero 404s, nav/
  cross-links/generateStaticParams untouched, CP2 and base service pages
  confirmed out of scope as instructed. **This closes the single largest
  structural SEO issue found in the audit.**
- **{{date}}** — Important finding from the git-status check: **C3 (the @id
  NAP-consistency fix) was only half-committed.** ServicePageLayout.tsx's half
  landed in 92a0f37; app/(marketing)/areas/[slug]/page.tsx's half — the 31
  area pages, arguably the more important half since their whole job is
  local/NAP signalling — was never committed. Confirmed: the committed HEAD
  still emits, on every /areas/{town} page, a second conflicting definition of
  the same @id as the canonical business node, with the old display-format
  phone (07486 534895 vs canonical +447486534895) and a different areaServed
  set. This bug was reported "fixed and verified" — but verification was
  against the working tree, which had the fix, not against what was actually
  committed. **Process lesson, adopted going forward: "done and verified"
  reports must state commit status explicitly, not just correctness** — this
  is at least the third time uncommitted work has caused confusion in this
  project (Stage 6-8 backlog, the GA4 bundle twice). Also confirmed uncommitted:
  H3 (/services missing h1 fix). Confirmed clean: FAQPage JSON-LD did land in
  92a0f37, not missing. PROJECT-REBUILD's 306-line diff confirmed as Richard's
  own intentional paste of the version I supplied — safe to commit as-is, no
  investigation needed.
  **Plan**: amend 92a0f37 to fold in the area-page @id fix (safe, nothing
  pushed, makes the committed history accurately represent C3 as one coherent
  fix across both surfaces rather than a misleading split), update
  docs/stage-c2-c3-service-schema.md to match. H3 lands as its own small
  commit. GA4 bundle (.env.example/lib/analytics.ts/next.config.ts) gets read
  properly before proposing a commit grouping, not assumed.
- **{{date}}** — All 5 items confirmed committed: C3 amend (5021ce4, folded
  area-page @id fix into 92a0f37, doc updated to match — the NAP-consistency
  bug is now genuinely fixed on the committed codebase, not just the working
  tree), H3 (d02e49b), GA4 split correctly into two commits by actual concern
  rather than by file (4c90e95: env var change; bbc26c9: security headers
  alone, tagged Stage H2 to map back to the audit finding), PROJECT-REBUILD
  (7e604c6, verbatim, no content edits), stage docs (cc8d2f8). Working tree
  clean except docs/ACTION-PLAN.md and docs/FULL-AUDIT-REPORT.md (untracked,
  correctly left alone as out of scope for these 5 items) — asked to commit
  those too. **This closes the entire post-SEO-audit fix cycle.** A final
  git status/git log check to see the clean end state directly (not another
  summary) is a good first task for the next session, given how many rounds
  of "reported done, actually uncommitted" this cycle went through.
- **{{date}}** — PROJECT-REBUILD verified clean and committed as `915728e`,
  confirmed against actual `git status` output (working tree fully clean,
  nothing modified/untracked) — closes the post-audit cycle for real.
  **Business email corrected**: info@trustedroofrepairs.uk (on-domain)
  replaces info@trustedroofrepairscolne.co.uk (old domain) as the confirmed
  address going forward, updated in Prompt 6 and the Web3Forms-signup TODO.
  **Reopened, not carried over as resolved**: unlike the old address, the new
  one's live/receiving-mail status hasn't been confirmed yet — needs
  confirmation from Richard before Web3Forms signup or any notification
  wiring uses it.
- **{{date}}** — Four long-open discovery TODOs resolved by Richard in one
  batch: **founding date confirmed as April 2004** (~22 years trading as of
  this rebuild's 2026 launch — now usable honestly in copy; note this doesn't
  retroactively excuse the live site's unsubstantiated "20+ Years" claim,
  which was asserted with zero backing at the time and is bundled with a
  fabricated Trustpilot badge regardless of whether the number itself checks
  out); **exact address confirmed as 5, The Arcade, Colne, Lancashire, BB8
  0HX** (Richard flagged the Google Business Profile listing as needing an
  update to match — added as a new TODO, his own account, not a Claude Code
  task); **info@trustedroofrepairs.uk confirmed live** — Web3Forms signup
  in progress, waiting on Web3Forms' own confirmation email before the
  access key is available.
  **New item surfaced, not previously tracked explicitly**: no private
  GitHub repo or Vercel project exists yet for this site — the repo has been
  local + committed throughout (every commit hash in this log), but pushing
  to a remote and connecting Vercel hasn't happened. Added as its own TODO;
  was always implicitly Prompt 8/deploy scope but worth tracking explicitly
  now that launch is getting closer.
- **{{date}}** — Web3Forms access key done: signed up under
  info@trustedroofrepairs.uk, key generated and added to .env.local. This
  unblocks the GA4 DebugView verification step (submit one real test lead,
  confirm form_submit then generate_lead land on G-WYY6T9CCRT) — sent to
  Claude Code next.
- **{{date}}** — Claude Code confirmed no browser automation available in
  this session (no Playwright, no GA4/Gmail connector authorized) — the
  DebugView watch and inbox check genuinely need a human at a browser, not
  something to route around with curl/API calls. **Decided: defer the GA4
  DebugView test until the site is actually live**, rather than testing
  locally now. TODO updated to reflect this explicitly.
- **{{date}}** — **Important correction**: Richard confirmed G-WYY6T9CCRT (the
  property this whole rebuild has been porting event logic onto) sits on a
  Google account he doesn't control — not previously known. This changes the
  plan: a genuinely new GA4 property needs creating under Richard's own
  account, with the event vocabulary/logic (unchanged, still worth keeping)
  pointed at a new Measurement ID instead. No historical GA4 data carries
  over — fresh property, fresh data from launch. Added as a new TODO ahead
  of the hard pre-deploy GA4 requirement, which itself updated to reference
  "the new property" rather than hardcoding G-WYY6T9CCRT. Walkthrough for
  creating the account/property/data stream to follow in chat.
- **{{date}}** — New GA4 property created under Richard's own account:
  **Measurement ID G-MH69L5C2CR**, replacing G-WYY6T9CCRT everywhere in code.
  Sent to Claude Code to swap into .env.example/.env.local. This is the ID
  to use for the deferred post-launch DebugView test and the hard pre-deploy
  Vercel env var requirement.
- **{{date}}** — GA4 ID swap verified: committed as 02964fc, confirmed via
  clean rebuild grep (zero hits for old ID, new ID present in build output),
  no hardcoded reference in application code (lib/analytics.ts correctly
  reads process.env.NEXT_PUBLIC_GA4_ID). **Real issue caught along the way**:
  .env.example had a real Web3Forms access key filled in instead of a
  placeholder — real secrets in .env.example get baked permanently into git
  history the moment they're committed, unlike .env.local which is
  gitignored. Sent to Claude Code to fix (placeholder in .env.example, real
  key moved to .env.local, confirm .env.local actually gitignored) before
  anything else gets committed to this repo — not yet confirmed done.
- **{{date}}** — GSC set up: fresh domain property for trustedroofrepairs.uk
  created and **verified** (DNS TXT method) under Richard's own Google
  account — correctly following this doc's "new build" path rather than
  hunting for a pre-existing property. Sitemap submission deliberately held
  until the rebuild is actually live rather than submitted against the old
  site. Domain registrar/DNS host itself still not named — open TODO since
  §0, unresolved by this.
- **{{date}}** — **Site is genuinely live.** GitHub repo created and pushed,
  Vercel project created and connected, env vars set (NEXT_PUBLIC_GA4_ID,
  NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY), domain added with correct config
  (apex trustedroofrepairs.uk on Production, www → apex via 308 redirect,
  "redirect apex to www" deliberately left unchecked to preserve the
  non-www canonical decision). whatsmydns.net confirmed global A-record
  propagation fully converged on Vercel's IP (216.150.1.1, verified via
  WHOIS as a genuine Vercel allocation) — not mid-propagation, fully done.
  Some devices (Richard's usual phone, desktop via VPN) still showed the
  old site briefly — confirmed as local resolver/VPN DNS caching, not a
  real config problem, since a second phone on a fresh network path loaded
  the new site correctly immediately. Vercel's "payment failed" account
  warning was flagged during setup — confirm resolved before treating
  deploy as stable long-term.
- **{{date}}** — **Root cause of the lingering old-site sightings actually
  pinned down, refining the previous entry.** Richard's home WiFi kept
  serving the old Netlify site, and separately GA4 reported "tag not
  detected" — traced properly rather than assumed. Claude Code's own
  `curl`/`dig` (run on Richard's dev machine, same network) also returned
  the OLD site's IP, which looked like a contradiction against the global
  propagation check. Resolved by comparing a DNS-over-HTTPS query direct to
  Cloudflare (bypasses local/ISP resolvers entirely) against a normal
  system-level curl on the same machine: DoH correctly returned Vercel's IP
  (216.150.1.1), while the system resolver returned a different IP
  (63.176.8.218, ownership not conclusively identified). **Conclusion:
  Richard's home network (router or ISP resolver) is intercepting/serving a
  stale answer for this specific domain — not a Vercel, DNS-record, or
  deploy problem.** The GA4 "tag not detected" result was Richard
  inadvertently testing against the old Netlify site his own network kept
  serving him, not a real tracking gap. Fix: change DNS on the router
  itself (not just one device) to 1.1.1.1/8.8.8.8 and reboot it. GA4
  DebugView re-test still pending, should be retried once this is fixed.
- **{{date}}** — **Correction to the above**: GA4's own "Test your website"
  tool subsequently still reported "tag wasn't detected" even after the
  router-DNS fix — this couldn't be explained by Richard's local network,
  since Google's tester runs from Google's own infrastructure, not through
  Richard's router. Verified independently via a direct fetch of
  https://trustedroofrepairs.uk from outside Richard's network: confirmed
  the correct rebuild is genuinely live externally (real reviews, new nav,
  Cherry Picker/Velux services all present) — but that fetch method strips
  `<script>` tags, so it couldn't directly confirm the gtag script's
  presence. Suspected cause raised: NEXT_PUBLIC_GA4_ID possibly not set (or
  not yet redeployed) in Vercel's Production environment — this doc's own
  hard-pre-deploy-requirement risk materializing. **Resolved**: Google's
  "Test your website" tool subsequently confirmed "Your Google tag was
  correctly detected on your website" — exact fix not confirmed in detail
  (could be the env var being set/redeployed, or simply Google's tester
  catching up). GA4 tag installation now genuinely confirmed working.
  Still open: the specific form_submit → generate_lead lead-flow DebugView
  test, which confirms tag installation but not the full event chain.
- **{{date}}** — Post-launch content update: added an optional banksman day
  rate (£150, separate from and not included in the £200 operator rate —
  Richard confirmed he usually brings one when operating the machines, and
  wanted it offered as a priced extra, not folded into the base rate) to
  cherry-picker-hire pricing. **Real finding**: the main /cherry-picker-hire
  page and the 31 /cherry-picker-hire/[town] pages don't share JSX (only a
  shared data file for the numeric constants), so this needed edits in
  three places — data/cherry-picker-hire.ts (new banksmanDayRate constant),
  the main page's bullet list, and cherryPickerTownPage.tsx's separate
  teaser bullet list. Verified rendering correctly on the main page plus
  3 sample town pages (colne, nelson, barnoldswick), not just diffed.
  Confirmed via grep no other pricing references (FAQ, JSON-LD/schema, area
  pages) needed updating — the AggregateOffer/Service schema only carries
  the published day-rate range, not operator/banksman figures. Sent to
  commit and push; will auto-redeploy on Vercel from master.
- **{{date}}** — Push required manual auth from Richard's own terminal
  (Claude Code's sandbox has no stored GitHub credentials — expected, not a
  bug). Pushed successfully, commit f560655. Vercel dashboard confirms this
  deployment as Ready + Production, ~3h old. **Not independently verified
  by Claude (chat)** — repeated web_fetch checks of the live page kept
  returning the exact same old deployment hash (dpl_5iWmFDRfkVp21zeCPgnLF6NtBtFs),
  which given the Ready/Production status in Vercel looks like a fetch-tool
  caching issue on Claude's end (a recurring pattern with this tool) rather
  than a real deploy problem. **Richard has visually confirmed the live
  site looks correct** — treating this as done on that basis. Formal
  re-check with a fresh fetch deferred until the rest of the TODO list is
  worked through. Separately, Vercel's "payment failed" warning is still
  outstanding — Richard is waiting on an incoming payment to clear before
  he can pay Vercel. Flagged: if Vercel actually suspends the account before
  that clears, the live site would go down — worth watching the timeline.
- **{{date}}** — Real test lead submitted through the live /contact form —
  confirmed end to end on the Web3Forms side: visible in the Web3Forms
  dashboard submissions list, and the notification email landed correctly
  in info@trustedroofrepairs.uk with all fields intact (name, phone,
  postcode, service type). This confirms the email delivery half of the
  lead chain genuinely works on the live site, not just in dev. GA4 side
  (form_submit/generate_lead actually firing) not yet separately confirmed
  — worth checking Realtime/DebugView for this same submission or a fresh
  one while it's easy to test.
- **{{date}}** — **GA4 lead-flow fully confirmed, the last real technical
  unknown on analytics closed.** With GA Debugger extension active and
  DebugView open live, a fresh test submission through /contact showed the
  complete event sequence firing correctly and in order: form_start →
  form_submit (3:33:06) → page_view for /thank-you → generate_lead →
  lead_submitted_confirmation. Both halves of the lead pipeline (Web3Forms
  email delivery and GA4 event tracking) are now independently verified
  working on the live production site, not assumed from code review or dev
  testing. This closes the entire post-launch analytics verification
  thread that started with the GA4 account-ownership discovery.
