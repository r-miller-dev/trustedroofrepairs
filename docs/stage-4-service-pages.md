# Stage 4 — Service pages

`/services` plus the four service pages, all static. The footer on **every** page
had been linking to all five as 404s since Stage 3.

## Where things live

| File                                          | What                                                        |
| --------------------------------------------- | ----------------------------------------------------------- |
| `app/(marketing)/(services)/<slug>/page.tsx`  | The four routes. Ten lines each.                            |
| `app/(marketing)/services/page.tsx`           | The overview.                                               |
| `components/services/ServicePageLayout.tsx`   | The shared shell.                                           |
| `components/services/servicePage.tsx`         | Resolver: id → registry entry + copy, and the metadata builder. |
| `data/service-content.ts`                     | The copy. **Read its header before editing.**               |

## URLs: `/gutters`, not `/services/gutters`

The live site's service URLs have no `/services/` prefix, and they carry whatever
ranking and backlinks the business has. The brief asked for the files "under
`app/(marketing)/services/`" *and* for the slugs to match — which can't both be
literal. Resolved with a **`(services)` route group**: it organises the four
without contributing a path segment. `/services` itself is a real segment for the
overview.

**Routes are hand-written, not a `[slug]` dynamic segment.** Four explicit files
cannot silently stop existing; a dynamic segment puts all four behind a
`generateStaticParams` list that has to agree with `data/services.ts` to exist at
all. The resolver **throws at build** on a missing service, missing copy, an
unlisted service, or a null href — the id is written in this repo, not received
from a URL, so a miss is a typo and should never ship as a 404.

## The find: every live service page closes with a fabricated review

All three of `CLAUDE.md`'s placeholder testimonials are on the live service
pages, wearing different hats:

| Live page | Quote |
| --- | --- |
| `gutters.html` | "Sarah M., Trawden" |
| `broken-tiles.html` | "Dave T., Colne" |
| `roof-leaks.html` | "John & Mary P., Foulridge" |

> **Auditing gotcha:** grepping for `John P.` **under-reports** — the live page
> renders it "John & Mary P.". Anyone checking for the known three names by
> string match will miss it. `chimney-repairs.html` has no testimonial.

**None are carried over, and nothing replaces them.** `ServicePageLayout` has no
testimonial slot at all — not an empty one, not one behind a flag, because a slot
is an invitation to fill it. The section in that position pulls **real
photographs of that service from `data/gallery.ts`** instead.

That's an upgrade, not a compromise: a stranger's quote asks to be believed, a
photograph of the actual gutter doesn't. It also **fails safe** — no job matches
the service, no section renders, nothing reaches for filler. Verified 0
fabricated quotes across all five rendered pages.

## Copy: the client's own, with three departures

All documented in `data/service-content.ts`'s header. Everything traces to a
sentence the client already published.

| Departure | Reason |
| --- | --- |
| **UK spelling** | The live copy is inconsistently American — "specialize", "localized", "utilize". Spelling only; not a word of substance changed. |
| **No phone numbers in prose** | The live copy hardcodes **07467 062511 — the old number** — six times per page. Numbers now come from `contact` in `lib/design-tokens.ts`, so they can't rot in prose again. |
| **chimney-repairs gets FAQs** | It's a third the length of the others live and has none. The added FAQs restate the three faults and the photos-first process **that page already describes**, rather than introducing capabilities it never claimed. |

**What may never be added here:** any claim the business hasn't made itself. No
years-established figure (still an open TODO), no "fully insured", no
accreditation, no rating. The live site's hero is in trouble for exactly that.

**Meta titles and descriptions are the live site's own.** Those pages rank on them
today and the URLs are being preserved precisely so that doesn't reset.

## Page shape

Hero (`limestone-50`) → why it matters (white) → what's included (`limestone-100`)
→ **evidence from the gallery** (white) → the pitch (`limestone-50`) → FAQs
(white) → shared `CtaBand` (`brand-600`). Follows `app/page.tsx`'s band rhythm.

- FAQs use **native `<details>`**, not a JS accordion: keyboard- and
  screen-reader-correct for free, works before hydration, and the browser's own
  find-in-page can open it.
- `/services` reads **`listedServices`**, so `cherry-picker-hire` can't appear by
  someone forgetting to filter, and health checks (`href: null`) are described
  there rather than getting a page.
- The overview's per-service bullets are each page's own `offers` list — one copy
  of that sentence, so the two can't drift.

## Gotchas

- **Card borders belong on the `<li>`, not the `<Link>`.** Both here and on the
  gallery hub the border sat on the link, which sizes to content rather than
  filling the stretched grid cell — so a job title wrapping to two lines
  ("Commercial Gutter Cleaning Bradford" does) rendered a visibly taller card.
  Fixed with `h-full`; verified by measuring (393/393/393).
- Remaining nav/footer 404s are `/areas/*` (Prompt 5) and `/about`, `/contact`,
  `/faq`, `/reviews` (Prompt 6) — expected, and correctly absent from the sitemap.
- **Next up, CP1**, and it's genuinely unblocked: operator certification is
  confirmed, pricing figures are given in the prompt, and `ServicePageLayout` now
  exists to sit alongside. It adds an **8th nav item** — Stage 3 already found the
  header overflowing at 1280px with seven, and "Get a Quote" was seen clipping at
  1280px during this stage's screenshots. **Re-check 1024–1920px; don't assume the
  earlier fix holds.**
