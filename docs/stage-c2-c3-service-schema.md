# Stage C2/C3 — JSON-LD: un-gate the Service graph, de-duplicate the business @id

Two SEO-audit findings about the per-page structured data, fixed together across
**both** surfaces that emitted it: the shared service-page layout and the 31 area
pages. Committed as `5021ce4`.

## Where things live

| File | What |
| --- | --- |
| `components/services/ServicePageLayout.tsx` | `serviceJsonLd` + the `<script>` that renders it — the base and town service pages. |
| `app/(marketing)/areas/[slug]/page.tsx` | The `/areas/{town}` page's `Service` graph — the C3 half that had been sitting uncommitted. |
| `lib/seo.ts` | `businessId` — the stable `@id` both surfaces now reference. Pre-existing; not changed here. |

## C2 — the Service graph was gated on `town` (service pages)

The block emitting the `Service` (and `FAQPage`) JSON-LD in `ServicePageLayout`
was wrapped in `{town && (…)}`, so it rendered **only on the town variants**
(`/gutters/colne`) and **not on the base head-term pages** (`/gutters`, …). Those
base pages — the ones most likely to rank and earn links — shipped with nothing
but the sitewide business node and no Service at all.

Now it renders unconditionally; `town` only decides whether the Service is scoped
to a place via `areaServed`. Renamed `townServiceJsonLd` → `serviceJsonLd`, and it
takes `content` so the approved FAQs fold into the same `@graph`.

## C3 — both surfaces redeclared the business node, with conflicting values

Both `ServicePageLayout` (town variant) **and** every `/areas/{town}` page built a
fresh `RoofingContractor` node inline, keyed on the same `@id` (`…/#business`) as
the canonical node in `lib/seo.ts` but disagreeing with it:

- **phone** — the display format `07486 534895`, where the canonical node uses
  `+447486534895`;
- **url** — a trailing-slash form;
- (area pages) an `areaServed` over *all* parishes, vs the canonical node's
  `copyTone === "local"` subset.

Same `@id`, multiple conflicting definitions, across 150+ service-town pages and
all 31 area pages — the live NAP-consistency bug. Both surfaces now reference the
one node: `provider: { "@id": businessId }`. The `Service`'s `areaServed` is what
scopes each page to its place; the business node itself is never restated.

`ServicePageLayout`'s `<script>` also now goes through `jsonLdScript` (from
`lib/seo.ts`) for `<`-escaping, instead of an inline `.replace()`.

## Why the area-page half landed late

The C3 fix for `ServicePageLayout` and the C3 fix for `areas/[slug]/page.tsx` were
written at the same time, but only the layout half was committed (accidentally, via
the first C1 commit — see below). The area-page half stayed in the working tree, so
for a stretch the **committed** codebase still emitted the conflicting node on all
31 area pages while the finding was reported fixed. Both halves are now in
`5021ce4`; the whole of C3 is committed.

## What stayed deliberately absent

No change to the standing omissions, for the standing reasons (CLAUDE.md):
`aggregateRating`/`review` live on the business node in `lib/seo.ts`, not here;
`geo`/street address/`openingHours` are not in `reference/` and §0 says do not
invent them. `FAQPage` is Google-rich-result-ineligible on a commercial site
(Aug 2023) but is read by AI answer engines, which is why it is emitted anyway.

## Commit-history note

This work was first committed as `0d60ff5` ("Stage C1"), which had bundled the
uncommitted `ServicePageLayout` schema changes in with the C1 content-depth edits.
That commit was soft-reset and re-split into a schema commit and a content-depth
commit; the schema commit was then **amended** to fold in the `areas/[slug]` half
of C3 so the finding reads as one coherent fix. Final commits:

- `5021ce4` — Stage C2/C3 (this doc): `ServicePageLayout.tsx` + `areas/[slug]/page.tsx`.
- `013865f` — Stage C1: content depth (`docs/stage-c1-content-depth.md`).

The combined tree of `5021ce4` + `013865f` equals the reviewed `0d60ff5` plus the
area-page C3 fix (the one file that was never in `0d60ff5`).
