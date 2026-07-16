# Stage 9 — Pre-launch QA

Prompt 9 is the whole-site QA sweep before deploy prep: links, titles/meta,
alt text, responsiveness, console cleanliness, Lighthouse, a branded 404, and a
deliberate re-check of the reviews and the iPad-band navigation. Most checks were
run against the real production build (`next build` → `next start`) and the
prerendered HTML, not just source — the authoritative artefact.

## New page

### `app/not-found.tsx` — branded 404
Root-level, so Next serves it for **every** unmatched URL across the site, wrapped
in the root layout — announcement bar, header and footer come for free, so a lost
visitor keeps the full nav. Branded to the design system (limestone ground,
display heading, pitch rule), an on-brand headline ("This page has slipped off the
roof"), and the two routes the brief names — **Home** and **Areas** — as primary
buttons, plus three high-intent recovery links (services, areas, contact). No
invented claims.

- No `metadata` export: Next only reads one from `global-not-found.js`, not
  `not-found.js`. It already injects `<meta name="robots" content="noindex">` on
  the 404 response (verified), which is what matters; the title falls back to the
  layout default and the page is absent from the sitemap.
- Verified in-browser: returns **HTTP 404**, renders the branded H1, header and
  footer present, links to Home and Areas present, **zero console errors**.

## Defects found and fixed

### 1. Duplicate `<title>` — `/gutters` vs `/gutters/colne`
Extracting every `<title>` from all 218 prerendered HTML files showed **217/218
unique**, with one exact collision: the gutters **service hub** and the
**Colne gutters town page** both rendered `Gutter Cleaning & Repairs in Colne`.
Colne is the home town, so the hub's authored `metaTitle` (which ends "in Colne")
matched the town page's generated `${formalName} in Colne`. The other four
services already avoid this — their hub `metaTitle` differs from their
`formalName`; gutters was the one that coincided.

**Fix** (`data/service-content.ts`): gutters hub `metaTitle` →
`Gutter Cleaning, Repairs & Unblocking in Colne`. "Unblocking" is a real listed
offer (downpipe unblocking), not filler. Rebuilt and re-checked: **0 duplicate
titles**, all 218 unique.

### 2. Colour-contrast failure — CtaBand intro on brand-600
Lighthouse (accessibility) flagged the shared closing band's intro paragraph:
`text-brand-100` (#dbeafe) on `bg-brand-600` (#2563eb) = **4.23:1**, under WCAG
AA's 4.5:1 for 18px normal-weight text. Because `CtaBand` closes most pages, this
was site-wide.

**Fix** (`components/site/CtaBand.tsx`): `text-brand-100` → `text-brand-50`
(#eff6ff), which lifts it to ~**5.45:1** and stays a shade softer than the white
heading. Scoped to CtaBand only: the other on-dark `text-brand-100` uses
(PromiseSection, contact steps, footer) sit on brand-900/950 where the same colour
clears ~9:1 and is fine — confirmed before touching them. Re-ran Lighthouse:
`color-contrast` now **passes** (0 failing nodes).

### 3. Two stale code comments (`app/layout.tsx`)
Not user-facing, but factually wrong post-CP1/RV1 and worth not leaving to rot:
"Seven nav items" → "Eight" (CP1 added the eighth), and the business-JSON-LD
comment still said review/aggregateRating were withheld "while the testimonials
are placeholder" — they've been live since RV1. Corrected to match reality.

## Checks that passed clean (no change needed)

- **Internal links** — crawled every `<a href>` in all 218 prerendered pages: 214
  distinct internal targets, **all resolve** to a real route. Zero broken links.
- **Meta descriptions** — **217 of 218 carry a description, all distinct**; the
  one without is Next's internal `_global-error` fallback (not a real, indexed,
  or sitemapped page). Its prerendered shell stays Next's built-in and is
  untouched, but the custom `app/global-error.tsx` runtime boundary now emits its
  own `noindex` and description (belt-and-braces), so an actual error screen is
  labelled the way the 404 is.
- **Alt text** — all **428** rendered `<img>` carry an `alt`; the only empty-alt
  cases are 4 decorative images on the internal, robots-disallowed `/style-guide`.
  Gallery alts are generic-but-true by design (service + optional town, "photo N"
  to disambiguate) — the pipeline deliberately never describes a photo it hasn't
  seen (`process-gallery-photos.ts` `altText()`), consistent with this build's
  no-fabrication rule. Present, service-relevant, correct by design — not a defect.
- **Responsiveness** — no horizontal overflow on any representative page at
  360 / 768 / 1024 / 1279 / 1440 / 1920 px (`documentElement.scrollWidth` never
  exceeded `clientWidth`).
- **Console** — no JS errors, page errors or failed **site**-asset requests across
  17 pages. The one recurring `requestfailed` is the GA4 `/g/collect` beacon,
  which fails only because the sandbox has no route to google-analytics.com —
  environmental, not a site bug.
- **Reviews** (replacing the old placeholder check) — all **8** genuine reviews
  render on both the homepage and `/reviews`; **no placeholder notice** on either
  (the `reviewsArePlaceholder` flag is false). The business JSON-LD carries
  `AggregateRating` **5.0 / reviewCount 8** with **8** `Review` nodes, derived from
  the array, not hardcoded. `areaServed` is scoped to the **29** local towns
  (Tiers 1–3); the two Tier-4 extendedReach towns (Blackpool, Preston) are
  correctly excluded — the Stage 7 scoping still holds.
- **iPad band (1024–1279px)** — re-verified per the brief's explicit ask: at both
  1024px and 1279px the desktop nav is hidden, the hamburger button shows, the
  menu opens, lists all **8** nav items, and **every one resolves 200**.

## Lighthouse

Homepage, production build, mobile emulation. Scores are noisy on localhost
(performance moved 63→82 between runs, best-practices 100→93), so they're read as
"reasonable", per the brief, rather than absolute:

| Category | Score |
| --- | --- |
| Performance | 63–82 |
| Accessibility | 96 |
| Best Practices | 93–100 |
| SEO | 100 |

- **Performance** is dominated by hero LCP under simulated mobile throttling. The
  standard levers are already pulled: the hero uses `next/image` with `priority`
  and a `sizes` hint, and it's a Stage 8 WebP master — so there's no cheap win
  left here; the number is largely the throttled-localhost environment.
- **Accessibility 96** after the contrast fix. Two residual axe items, reviewed
  and **accepted, not blindly chased to 100**:
  - `target-size` on the **desktop** horizontal nav links — a pointer-only nav
    (shown ≥1280px); the links are ~36px tall (clear the 24px minimum). The header
    was tuned with heavy, documented width constraints (see `SiteHeader.tsx`), so
    re-padding it to satisfy a desktop-only touch heuristic isn't worth the
    regression risk.
  - `label-content-name-mismatch` on the logo link — its `aria-label`
    ("Trusted Roof Repairs — home") **does** contain the visible text
    ("Trusted Roof Repairs"), which satisfies WCAG 2.5.3; the extra "home" is a
    deliberate affordance for screen-reader users. Defensible as-is.
- **Best Practices** run-to-run dip is `errors-in-console` (the same environmental
  GA beacon) and an intermittent `image-size-responsive` — both environmental.
- **SEO 100.**

## Deliberately not done

- The **4 unplaced legacy photos** from Stage 8 remain unplaced — still an open
  content decision, not forced in during QA (the brief left this to a deliberate
  later call).
- No page copy was rewritten beyond the single gutters title fix; QA stayed to
  defects, not content redesign.
