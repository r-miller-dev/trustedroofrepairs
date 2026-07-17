# Stage CP2 — Cherry picker hire per-town pages

`/cherry-picker-hire/[town]` for all 31 towns in `data/parishes.ts`
(`dynamicParams = false`, so any other slug 404s). A bespoke component in CP1's
voice — **not** the roofing `townServicePage` / `ServicePageLayout` template — plus
the sitemap and area-page cross-links that make the 31 pages reachable.

## Where things live

| File                                                    | What                                                             |
| ------------------------------------------------------- | --------------------------------------------------------------- |
| `components/services/cherryPickerTownPage.tsx`          | The component, metadata, static params, localized intro, JSON-LD. **Read its header.** |
| `app/(marketing)/cherry-picker-hire/[town]/page.tsx`    | Route file: `dynamicParams=false` + the three Next exports.     |
| `app/sitemap.ts`                                        | `cherryPickerTownPages` — the 31 URLs, enumerated separately.    |
| `app/(marketing)/areas/[slug]/page.tsx`                 | "Also from us" cross-link to each town's cherry-picker page.     |
| `components/ui/icons.tsx`                                | `CherryPickerIcon` (truck + boom + basket), house style.        |

## The tone is deliberately NOT the roofing split — do not "correct" it

The roofing town pages carry a two-tier `local` / `extendedReach` copy split:
a far town (Blackpool 45mi, Preston 28mi) gets apologetic, work-turning-away copy
because a 45-mile run for a gutter clean is a genuine bad fit. **Cherry picker hire
does not have that problem.** It is a day-rate service with fuel charged at cost
from the Colne base, so distance self-corrects in the price — a customer 30 miles
out simply pays more fuel, confirmed at quote. So the copy is **consistent and
confident across all 31 towns** ("we'll bring the truck out … fuel based on
distance, confirmed at quote"), with no tier split. Blackpool reads the same
confident framing as Colne. This is intentional; a future editor must not fold it
back into the roofing `copyTone` pattern.

## Localized intro, not spun text

Duplicate-content discipline is the same bar as the roofing town pages. The intro
is two paragraphs and the genuine per-town material is real: the **landmark names**
(researched per town in `data/parishes.ts`), the **real road distance**, and the
**county** (which drives a genuine cross-border sentence for the 11 Yorkshire
towns — "over the county line in West Yorkshire, but the border makes no odds to a
truck"). `placeSentence` has three real variants: home town / over the Yorkshire
border / the rest of Lancashire.

- **Home town (Colne, 0 miles) is special-cased.** It never emits "about 0 miles
  from our Colne base" — the exact unguarded phrasing the area page took pains to
  avoid — and its fuel sentence is worded for a base that *is* the town.

## Pricing: teaser, not the 14-model table

The full rate card is **not** duplicated across 31 pages — that is a lot of
repeated content and the table has one home. Each town shows a teaser ("Day rates
from £156 ex. VAT" + £200/day operator + fuel at cost + up to £595/day operated)
and links back to `/cherry-picker-hire#pricing-heading` for the complete card.
`fromTruck` and the offer range are **derived** from `cherryPickerRates`, so a rate
change in the data flows through — nothing is retyped here. (The rates themselves
are still not to be recalculated — see CP1 and the data-file header.)

## Photos are generic and shared

The `cherry-picker-hire` gallery job has **`matchedTown: null`** — it is a
multi-year portfolio of the machine in use, not work tied to one location — so
every town shows the same set (the same frames CP1 uses), captioned "example
photos", and no page implies they were shot in that town. There is no per-town real
photo evidence and none is invented.

## Schema

`Service` + `LocalBusiness`, with **`areaServed` set to the specific town** — same
SEO shape as the roofing town pages' Service node, but a plain `LocalBusiness`
provider, **not** the `RoofingContractor` spine. This is equipment hire and is kept
out of the roofing entity on purpose (CP1). No `@id` reference to `/#business`.

The offer is an `AggregateOffer` (low 356, high 595, `offerCount` 14,
`valueAddedTaxIncluded: false`), described in words, exactly as CP1 — the rate is
real but not the final cost (fuel on top), so a precise per-model price in a rich
result would read as a total no customer pays. No `aggregateRating`, `review`, or
accreditation identifier — none is evidenced in this repo (CLAUDE.md).

## Cross-links and sitemap

- **Area pages** (`/areas/[slug]`) now carry an "Also from us" block below the five
  roofing services, linking to that town's cherry-picker page. It sits **below** the
  roofing list with its own note rather than blended into it — cherry picker hire is
  a separate offering (`listed: false`), not a sixth roofing service. Every town has
  a page (`dynamicParams=false` over the same `parishes`), so the link always
  resolves, including Blackpool/Preston.
- **Sitemap:** `cherryPickerTownPages` is enumerated **separately** from the roofing
  `listedServices × parishes` cross product, because cherry picker hire is not in
  `listedServices`. Driven off the same `parishes` array, so it cannot list a page
  that isn't generated or miss one that is. Verified: 31 unique URLs, no duplicates.

## Verification

`tsc --noEmit`, `eslint`, and `next build` all clean — 255 static pages (up from
224: +31). Spot-checked the rendered HTML for Colne (home), Haworth (cross-border),
Blackpool (far), Laneshaw Bridge (near): H1, intro (landmark + distance + county),
and the town-scoped `Service` JSON-LD all correct and genuinely varied. As in CP1,
`£{value}` server-renders as split text nodes with a `<!-- -->` between them, so
grep the DOM `textContent`, not the markup, when checking prices.
