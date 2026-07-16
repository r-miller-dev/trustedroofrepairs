# Stage CP1 — Operated cherry picker hire

`/cherry-picker-hire`, plus the eighth nav item. This page **resolves the forward
reference** `data/services.ts` has carried since CP0 — its `href` finally points
at something, which is what unblocks Prompts 4/5 to cross-link gallery jobs to
`service.href`.

## Where things live

| File                                          | What                                                    |
| --------------------------------------------- | ------------------------------------------------------- |
| `data/cherry-picker-hire.ts`                  | Rates, what-you-get, best-for. **Read its header.**      |
| `app/(marketing)/cherry-picker-hire/page.tsx` | The page + `Service` JSON-LD.                            |
| `components/site/SiteHeader.tsx`              | Nav item, and the breakpoint surgery below.              |

## The rates are not to be recalculated

`truckDayRate` is the reference self-drive first-day rate **with the client's own
×1.2 markup already applied** — their truck cost plus margin, not a competitor's
rate reproduced. Re-deriving it from any published price list yields a number that
looks similar and is wrong, and would quietly republish someone else's pricing as
this business's own. `operatedDayRate` = `truckDayRate` + a flat £200/day
operator. That invariant holds on all 14 rows and is documented **so a typo is
catchable by eye — not as a formula to regenerate the column from**.

Transcription was verified against the plan's table (all 14 exact, invariant holds
on every row), and the rendered table was verified through the DOM against the
data file (14/14 models, both columns).

> **Verification gotcha:** grepping the HTML for `£156` finds nothing even though
> the page renders it. React server-renders `£{value}` as two text nodes with a
> `<!-- -->` between them, so the literal string never appears. Check the DOM
> (`textContent`), not the markup.

**What the rates exclude, and why the page keeps saying so:** VAT (all figures ex.
VAT, per trade convention) and **fuel** (charged at cost on top, confirmed at
quote against distance from the Colne base — there is no fixed figure and one must
not be invented). It is a **day-rate service**: operated hire is normally a single
working-day booking, so there is deliberately no multi-day discount ladder — that
model exists for customers keeping a machine themselves, which is not what is sold
here.

## Claims discipline

- **Certification** is stated as prose only: the operator holds the relevant
  certification (IPAF/CSCS as applicable), which the client has confirmed. **No
  certificate number, no accreditation logo, no "fully insured"** — none of that
  is evidenced in this repo, and the live site's hero is in trouble for exactly
  that class of claim. The page offers to send the certification on request rather
  than asserting a credential as data.
- **"Best for" is suitability, not history.** The gallery folder is the only record
  of past cherry-picker work and it doesn't evidence most of that list. Phrasing
  that turns a capability into a claim ("we regularly…", "trusted by…") must not
  go in `bestFor`.
- **"Example photos", not "a recent job".** The folder is 12 frames sampled from
  work collected across ~21 months and two phones — a portfolio of the machine in
  use, not one job. CP0 flagged this; the copy honours it.
- Audited the rendered page: 0 occurrences of `AggregateRating`, `Review`,
  Trustpilot, "20+ Years", "Fully Insured".

## Schema

`Service`, **not** `RoofingContractor` — this is equipment hire and must not be
folded into the roofing spine Prompt 7 owns.

Price is a single **`AggregateOffer`** (low 356, high 595, `offerCount` 14,
`valueAddedTaxIncluded: false`) rather than 14 individual `Offer`s. The rates are
real published figures but **not the final cost** — fuel on top, VAT excluded. A
range, flagged and described in words, states what is actually known; fourteen
precise per-model prices in a rich result would read as a total nobody will pay.

## The header was already broken, before the eighth item

Measured across 1024–1920 **before** touching the nav:

| Width | Before |
| --- | --- |
| 1024, 1152 | ok |
| **1280** | doc scrolls horizontally 16px; row overflows its container by 80px; **"Get a Quote" clipped** (right edge 1296 > 1280) |
| 1366–1920 | row still overflows its `max-w-6xl` container by 80px — the header sits **misaligned against every section below it** |

The Stage 3 fix (hide the phone/tagline below `xl`) treated the narrow end and
left the bug at the wide end, where nobody looked. At `xl` the row needed **1232px
of a 1152px container**. Component widths at 1280: logo 361 (tagline alone 293),
nav 538, phone 154, quote 119.

### What the arithmetic forced

- **Eight items cannot fit at 1024px.** Eight items need ~688px of nav; at 1024 the
  row has ~540px for it once logo and CTA have taken theirs. No label shortening
  closes a 150px gap. → the desktop nav moved **lg → xl**.
- **The tagline can never come back.** The row is capped at `max-w-6xl` (1152px) at
  *every* viewport, so a wider screen never buys width. The tagline is 293px of
  that 1152; with eight items there is no width at which both fit. It is removed
  from the header outright, not hidden at a breakpoint. It still reads on the
  homepage hero and in the footer.
- **The header phone link is gone.** 166px saved for zero information loss — the
  sticky announcement bar carries the same number as a link, directly above, on
  every route. The original comment in `SiteHeader` already conceded this.

### The cost, stated plainly

**1024–1279px (iPad landscape, small laptops) now gets the mobile menu.** That is
the price of the eighth nav item. It is a real trade, not a free one.

> **The regression this nearly shipped:** moving the nav to `xl` while the menu
> button was still `lg:hidden` left 1024–1279 with **no navigation at all** — no
> bar, no button. Caught by measuring, not by reading. `xl:hidden` on the button
> and the mobile panel must track the nav's own breakpoint; while both were `lg`
> they agreed by luck.

After: every width 1024–1920 shows 0 document overflow, 0 row overflow, navigation
present, and "Get a Quote" never clipped. The menu was driven at 1152 to prove it
opens, lists all eight items, and reaches this page.

## Gotchas

- Stays **`listed: false`** in `data/services.ts`, deliberately: it is plant hire,
  not one of the roofing services, so it must not appear in the services grid, the
  footer's Services list, or `/services`. Its own nav item is how it is reached —
  a real, visible offering, not a hidden landing page.
- **Not built on `ServicePageLayout`.** That layout encodes the repair pages'
  argument (why the small job matters → why big firms won't → free quote). Forcing
  plant hire into it would blur the distinction the client asked to keep clear.
- `app/sitemap.ts` now filters services on **`href !== null`, not `listed`** —
  those came apart here. The invariant it leans on is **every service with an href
  has a page**, which was false until this stage. Another forward-reference href
  would put a 404 in the sitemap.
