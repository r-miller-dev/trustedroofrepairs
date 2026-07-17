# Stage VX1 — Velux window installation & repairs

`velux-windows` as a real, **listed** roofing service: `/velux-windows` plus the
31-town matrix `/velux-windows/[town]`. The architectural opposite of CP2 — where
cherry-picker-hire got a bespoke component because its day-rate/fuel economics
break the roofing tone, Velux's economics resemble the core roofing services, so
it **reuses the shared template and the 31-town copyTone logic as-is**.

## Where things live

| File | What |
| --- | --- |
| `data/services.ts` | `velux-windows` ListedService (accent `cedar`, `VeluxIcon`). Read its comment. |
| `data/service-content.ts` | `velux-windows` ServicePageContent — **written from scratch**, see below. |
| `data/gallery.ts` | `velux-windows-keighley-rd-colne` now `matchedService: "velux-windows"`. |
| `app/(marketing)/(services)/velux-windows/page.tsx` | Base route (shared `ServicePage`). |
| `app/(marketing)/(services)/velux-windows/[town]/page.tsx` | Town route (shared `TownServicePage`). |
| `lib/design-tokens.ts` + `app/globals.css` | 6th accent `cedar`. |
| `components/ui/icons.tsx` | `VeluxIcon`. |
| `components/ui/Card.tsx` | `cedar` added to both accent `Record<AccentName,…>` maps. |
| `components/home/ServicesGrid.tsx` | Reflow: 6 cards → two rows of three. |

## How little new code this needed

Because Velux is a listed roofing service shaped like the other five, nearly
everything is data-driven off `listedServices` / `services` and picked it up for
free — **no edits required** in: the sitemap (`servicePages` filters `href !== null`,
`townServicePages` iterates `listedServices`), the footer, `/services`, the
homepage grid, or the area pages' "what we do" list. The genuinely new surface is
two route files, one content entry, one gallery foreign key, an accent, an icon,
and the grid reflow.

## The copy is written from scratch — and stays at general competence

The other four service-content entries are the client's own live-site copy. There
is **no live Velux page to lift from**, so every sentence here is original. It is
held to the same rule as the rest of the build:

- **No accreditation.** No "Velux Certified Installer" or similar — none is held.
  An FAQ states plainly that other roof-window makes (Fakro, RoofLite) are fitted
  too, which is true and keeps the "Velux" usage honest as the genericised search
  term rather than a brand credential.
- No insurance position, no years-established, no rating. The differentiator the
  copy leans on is genuine competence — **the flashing kit and seal detailing**,
  which is where roof-window leaks actually come from — not a badge.

The `service-content.ts` header was updated: it no longer claims all entries are
lifted client copy (`health-checks` and `velux-windows` are the two written from
scratch, each flagged in place).

## The duplicate-`<title>` trap, avoided again

Colne is the home town, so the hub `<title>` and the `/velux-windows/colne`
town `<title>` (`${formalName} in Colne`) would collide unless the hub's
`metaTitle` differs — the exact issue Stage 9 caught on gutters. Hub `metaTitle`
is **"Velux Roof Window Fitting & Repairs in Colne"**, distinct from the town
page's "Velux Window Installation & Repairs in Colne". Verified site-wide: **281
prerendered HTML files, 281 distinct titles, zero duplicates.**

## Real local evidence exists here (unlike CP2)

CP2 had no per-town photo (its gallery job has `matchedTown: null`). Velux does:
`velux-windows-keighley-rd-colne` carries **both** `matchedService` and
`matchedTown: "colne"`, so `ServicePageLayout`'s two-key match lights up — the
Colne town page shows "This job, here in Colne" with the real photo, and the base
page shows it under "This job, on real roofs". Both verified in the built HTML.

## The 6th accent

`cedar` `#6f5334` (timber — Velux frames are timber; brown is distinct at icon
size from clay's terracotta). Verified **7.09:1 on white, 6.69:1 on limestone-50**,
clearing the ≥4.5:1 rule the accent block documents. Added to `@theme` in
globals.css (which generates the `bg-cedar-*` utilities) and mirrored in the TS
`accents` object; the style-guide swatch grid picks it up automatically via inline
styles. **Both `Record<AccentName, string>` maps in Card.tsx needed the key** —
`AccentName` is exhaustive, so a missing `cedar` is a `tsc` error, caught before
build.

## No top-nav item — deliberate, decided with the client

The plan said "add a nav item, same as cherry-picker-hire got." That was
re-examined and **overturned with client sign-off**: cherry-picker-hire needed a
nav item because it is `listed: false` and otherwise unreachable; Velux is
`listed: true` and already reachable via the services grid, `/services`, the
footer, and the area-page cross-links. The header is also at its 8-item ceiling
(CP1 dropped the desktop nav to `xl`, ~1232px inside a 1152px container, and gave
1024–1279px to the hamburger to fit 8) — a 9th item risks re-breaking the
"Get a Quote" clipping that stage fixed. So `SiteHeader` is untouched.

## Verification

`tsc --noEmit`, `eslint`, `next build` all clean. **287 prerender routes** (255 →
+32: `/velux-windows` + 31 towns), **281 prerendered HTML files** (249 → +32).
Spot-checked: hub/Colne/Preston titles + H1s; Preston `extendedReach` copy turns
small jobs away with the Velux `localNoun`; Colne real-photo evidence; sitemap has
the base + 31 town URLs; homepage grid shows six cards with the cedar accent; area
pages link `/velux-windows/[town]`. Zero duplicate titles site-wide.
