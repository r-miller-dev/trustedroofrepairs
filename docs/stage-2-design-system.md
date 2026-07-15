# Stage 2 — Design system

Refinement of the live trustedroofrepairs.uk identity, not a replacement. Review
at **`/style-guide`** (`npm run dev`). Not linked in nav, `noindex` via page
metadata; Prompt 7 adds the `robots.ts` disallow as well.

## Where things live

| File                             | What                                                        |
| -------------------------------- | ----------------------------------------------------------- |
| `app/globals.css`                | **The tokens.** Tailwind v4 `@theme` block — see note below. |
| `lib/design-tokens.ts`           | TS mirror for non-CSS consumers (schema, theme-color, icons) |
| `lib/cn.ts`                      | `clsx` + `tailwind-merge` helper                             |
| `components/ui/Logo.tsx`         | `LogoMark` (artwork) + `Logo` (lockup)                       |
| `components/ui/Button.tsx`       | primary / whatsapp / ghost, three sizes                      |
| `components/ui/Card.tsx`         | `Card`, `ServiceCard`, `TestimonialCard`                     |
| `components/ui/icons.tsx`        | Owned icon set, replacing the Font Awesome CDN               |
| `components/site/*`              | `AnnouncementBar`, `SiteHeader`                              |
| `data/services.ts`               | The 5 services, real copy, accent + icon per service         |
| `public/brand/*.svg`             | Logo artwork (source of truth for the raster set)            |
| `scripts/generate-favicons.mjs`  | `npm run brand:icons` → favicon set                          |

### Correction to the brief: there is no `tailwind.config.js`

The brief asked for tokens "in tailwind config + a design-tokens file". This
project is on **Tailwind v4**, which is CSS-first — there is no JS config, and
generating one would be inert. Tokens therefore live in the `@theme` block in
`app/globals.css`, which is the real config: every entry there generates
utilities. `lib/design-tokens.ts` is the second half of the ask and exists for
code that can't read CSS (the `theme-color` meta, JSON-LD, the favicon script).
The two are mirrors — **change both together**.

## What carried over untouched

- **brand-900 `#1e3a8a`** — the live `theme-color`. Exact.
- **brand-600 `#2563eb`** — the live CTA blue. Exact.
- **Lexend** for body and UI.
- **Colour-coded service icons** — the pattern, and each hue's intent.
- **The announcement bar** (sticky, phone + WhatsApp) and the tagline under the
  wordmark.
- **All five services' card copy**, verbatim. It's good, specific, and real.

## What changed, and why

| Change | Reason |
| --- | --- |
| slate-50 ground → **limestone-50 `#faf8f5`** | Same lightness, warm instead of cold. Warm ground under a cool blue reads local; cold ground under cool blue is every SaaS dashboard, and this business sells being the opposite. |
| Service accents → **material-derived set** | The live hues are stock Tailwind primaries at scattered lightness, chosen per card, and purple has no basis in roofing. Now moss/clay/water/brick/graphite, tuned to a common lightness so they read as one family. Intent preserved (green→moss, orange→clay, blue→water, red→brick). |
| Added **Archivo** for headings | Lexend is friendly but soft and goes limp at hero size. Headings only, 700–800. Both self-hosted via `next/font`, so the runtime Google Fonts request goes away. |
| Type scale pairs line-height + tracking per step; 3 fluid `clamp()` display sizes | Stops per-section re-guessing — the core failure of the ad-hoc approach. No breakpoint jumps 360→1920px. |
| Shadows tinted brand navy, not black | Black shadows over a warm ground go muddy grey. |
| Font Awesome CDN → **owned icon set** | Removes a render-blocking third party, and fixes a live bug (below). |
| Nav collapses below 1024px | Eight items wrapping on a phone currently push the hero off-screen. |
| Blue disc behind the mark → **shield** | The disc was the one piece of live brand recognition, so it was kept at first. It is still a neutral container that says nothing about the trade. A shield carries protection/trust directly, and its taper gives the mark a silhouette that survives being shrunk. See below. |
| Ghost button border brand-200 → **brand-500** | brand-200 is 1.34:1 on limestone — invisible. brand-500 (3.47:1) is the lightest step clearing WCAG 1.4.11's 3:1 non-text floor. |

### Contrast

Every pairing was computed, not eyeballed. All five service accents clear 4.5:1
on **both** white and limestone-50, so they're safe as icon or text colour on
either surface:

| Accent | Hex | on white | on limestone-50 |
| --- | --- | --- | --- |
| moss (gutters) | `#3f6b32` | 6.25 | 5.90 |
| clay (tiles) | `#a8501f` | 5.48 | 5.17 |
| water (leaks) | `#0e6f8e` | 5.70 | 5.38 |
| brick (chimney) | `#a3302a` | 6.97 | 6.57 |
| graphite (checks) | `#4a5a70` | 7.03 | 6.63 |

**The two WhatsApp greens.** WhatsApp's real brand green `#25d366` holds white
text at only **1.98:1** — unusable as a button fill. So:

- `--color-whatsapp` `#127a4d` — button fill, holds white at 5.36:1.
- `--color-whatsapp-bright` `#25d366` — the real green, **only** legal on
  brand-900, where it clears 5.22:1. That's exactly where the announcement bar
  uses it.

## The logo

No logo existed. The live mark is `fa-house-chimney-crack` from the Font Awesome
CDN, rendered at runtime — not an owned asset, and not valid in the
`Organization` schema's `logo` field.

The new mark: **a navy shield with a green tick.** Two paths, one artwork, every
size.

- **Shield, not a disc** — a disc is a neutral container that says nothing. The
  shield is the protection/trust cue the positioning already leans on, and its
  tapered point gives the mark an orientation a circle never has, so it is
  recognisable in outline alone.
- **Tick in `whatsapp-bright`** — already in the palette, already sanctioned for
  a glyph on navy, where it clears ~8:1. Reuses the trust signal rather than
  adding a colour.
- **Two paths, one stroke weight** — the tick is straight strokes with round caps
  at weight 9 on the 64 grid, which rasterises to ~2.25px at 16 and stays a
  shape. The shield's taper is the only curve, and it is the silhouette.

**Colours.** Shield `brand-950 #172554`; tick `whatsapp-bright #25d366`. That is
the whole palette of the mark.

`LogoMark` reads both as `var(--color-*)`, so the component holds no hexes. The
`public/brand/*.svg` files are rasterised by sharp with no `:root` to resolve
against, so they duplicate the hexes literally — **keep them in step**.

### No roofline, and what that costs

An earlier cut carried a roofline above the tick in a `brand-600 → brand-400`
gradient. It is gone. Blue on this navy is only ~2.5:1, so the roofline had to be
dropped below 32px regardless — which meant **two drawings to maintain, a 32px
boundary to remember, and a favicon that never showed the roof anyway.** Removing
it buys one artwork at every size and deletes the whole class of size-dependent
variation.

The cost is real and worth stating plainly: **the mark no longer refers to the
trade at all.** It reads as *trusted*, not as *roof*. The wordmark sits beside it
in every lockup and says "Roof Repairs" directly, so the mark does not have to —
but on its own (favicon, app icon, avatar) it is a trust badge, not a roofing
badge. That was accepted deliberately, not overlooked.

The deeper blues first proposed for the gradient (`#0F4C81` → `#2D6EA8`) measured
~2.2:1 on the navy and are recorded here only so they are not re-proposed.

On navy, the mark is **outlined, not inverted** — pass `onDark`, which adds a
limestone outline and changes nothing else. brand-950 on a brand-900 band is only
1.5:1, so without it the silhouette sinks. Keeping the artwork identical means the
footer and CTA bands carry the same mark as the header rather than a second
version of it. The square and maskable files sit on brand-900 and carry the same
outline for the same reason — they are not different cuts of the mark, just
different platform crops of it.

### Favicon set — `npm run brand:icons`

Nothing existed anywhere on the live site. Artwork in `public/brand/*.svg` is the
source of truth; the script rasterises it. Re-run it after any artwork change and
**look at the 16px output**.

| Output | Purpose |
| --- | --- |
| `app/favicon.ico` | 16 + 32 + 48 — the same artwork at each, not a cut per size |
| `app/icon.svg` | `rel=icon` (Firefox/Safari draw it at tab size) |
| `app/apple-icon.png` | 180, full-bleed square — iOS applies its own mask |
| `public/brand/icon-192.png`, `icon-512.png` | maskable, for a web manifest |
| `public/brand/logo-mark-512.png` | **Prompt 7**: the `logo` field in the `Organization`/`RoofingContractor` JSON-LD. Replaces the jobsite photo the old `prepare-site.js` wrongly used. |

The geometry is deliberately duplicated between `Logo.tsx` and the standalone
SVGs — the SVGs can't import from React. Change one, change the other.

## Bugs found in the live site along the way

1. **The chimney icon doesn't render.** The homepage chimney card uses
   `fa-chimney`, a Font Awesome **Pro** glyph, while the site loads Font Awesome
   6.4.0 **Free**. It has been rendering as nothing. Moot now, but worth knowing
   it went unnoticed.
2. **Colour-coding is only applied on the homepage.** `/services` renders every
   service icon `blue-400`. The pattern should be consistent or dropped; the
   rebuild applies it consistently via `data/services.ts`.

## Open questions for Richard

- **"Locations" → `/areas`.** The nav keeps the live label but points at
  `/areas`, the route the plan settled on (§9). Label and slug disagreeing is
  intentional but worth a decision.
- **Archivo.** Kept Lexend and added a display face rather than replacing it.
  Fraunces was considered and rejected as too boutique for the business.
- **No `data/reviews.ts`.** Deliberate — see below.

## Deliberately not done

- **No reviews data file.** Creating one now means writing fake reviews into the
  repo, one import away from going live. The live testimonials (Dave T., Sarah
  M., John P.) are confirmed placeholders. `TestimonialCard` is built and
  reviewable against obviously-marked specimen text on the style guide; the real
  file gets created when real reviews arrive from the Google Business Profile.
- **Header/bar not wired into `app/layout.tsx`.** Built and demoed on the style
  guide; Prompt 3 decides placement.
- **Light theme only.** No dark mode — not worth the surface area for this site.
- **Tailwind's default palette not cleared.** `bg-blue-900` etc. still resolve
  alongside the brand tokens. Adding `--color-*: initial` to `@theme` would force
  discipline; it also nukes `white`/`black`/`transparent`. Worth doing if ad-hoc
  colours start creeping back in.
