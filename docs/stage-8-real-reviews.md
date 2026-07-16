# Stage 8 — Real reviews go live (placeholder system removed)

The client supplied eight genuine, attributable customer reviews — confirmed to
be the **complete** set (not a five-star cherry-pick; all the reviews that exist,
all happen to be five-star). This stage replaces the three invented placeholder
testimonials with the real ones, clears the pre-launch blocker in CLAUDE.md §1,
and turns on the review structured data that was deliberately withheld until now.

## What changed

### `data/reviews.ts` — real data, flag off
- The three invented testimonials (Dave T./Colne, Sarah M./Trawden,
  John P./Foulridge) are **gone**, replaced by the eight real reviews, newest
  first.
- `reviewsArePlaceholder = false`. That one flag drives three things together so
  they cannot drift: (1) it removes the "not real customer reviews" notice from
  every surface, (2) it unlocks the `review` + `aggregateRating` JSON-LD, (3) it
  is the switch a future editor flips back if the reviews were ever pulled, which
  drops (1) and (2) in one edit.
- **Date precision is honest, not false.** Six reviews arrived with a calendar
  date and are stored to the day (`"2025-02-28"`). Two arrived only as a relative
  age — "38 weeks ago" (Paul Edwards) and "33 weeks ago" (Abdul Qadeer) — so we
  do **not** know their exact day; those are stored to **month precision**
  (`"2025-10"`, `"2025-11"`). Writing a made-up day onto an approximate review
  would be exactly the false precision this project avoids. The string's length
  is the source of truth for its precision: the cards render month + year for
  all, and the JSON-LD publishes each `datePublished` verbatim, so a
  month-precision review advertises a month-precision date.
- **No per-review location.** None of the sources carried the reviewer's town.
  The old `location` field is dropped rather than filled with invented towns.
  (One review names Prestwich in its body — that is the customer's own words
  about their own site, left in the quote, not asserted as a location tag.)

### `components/ui/Card.tsx` — `Testimonial` type
- `location: string` → `date: string`. The card now shows the reviewer's name
  and the **month + year** they left the review, via a small `reviewMonth()`
  formatter that parses the `YYYY-MM` prefix by hand (immune to `new Date`
  timezone rollover, and treats month-precision strings identically to full
  dates).

### `lib/seo.ts` — `review` + `aggregateRating` on the business node
- The site-wide `RoofingContractor` node now carries `aggregateRating`
  (`ratingValue` and `reviewCount` **derived from the array**, not hardcoded, so
  they can't drift — currently `"5.0"` over `8`) and a `review` array (one
  `Review` per entry: `Person` author, `datePublished`, `reviewBody`,
  `reviewRating`). Built via `ratingMarkup`, gated on the same
  `reviewsArePlaceholder` flag — while that flag is true it is `{}` and adds
  nothing.
- This node is rendered once by the root layout, so it appears on every page
  (homepage, `/reviews`, all 31 area pages). It is **not** duplicated onto the
  per-town JSON-LD, which shares the same `@id`; a second partial definition of
  one entity would be noise.

### `⚠ THE STARS WILL NOT SHOW IN GOOGLE — and that is expected`
Documented in the code (`lib/seo.ts`) and repeated here so nobody "debugs" it
later. Since a **September 2019 Google policy change, still in force**, Google
does not render star rich-result snippets for **self-serving reviews** — reviews
about a business that are hosted on that business's own site. So this
`AggregateRating`, however genuine and correct, will **not** put gold stars under
our search result. That was never structurally possible from on-site markup,
regardless of how correct the markup is.

We include the markup anyway because:
- it is **true** — real reviews, real reviewer names, real dates;
- the review text is **visibly present on the page**, which is what Google's own
  structured-data guidelines actually require;
- it describes the entity accurately for any consumer that reads structured data
  without applying Google's snippet-eligibility rule (other search engines,
  assistants, LLMs).

**Where visible stars actually come from:** the Google Business Profile itself.
That is a separate, **not-yet-finalised** piece — the old GBP listing is
mid-update. Until it settles we are **not linking to it from the site** (no point
pointing at something about to change).

### Copy / comment corrections on the surfaces that show reviews
Flipping the flag would otherwise have left several now-false statements live:
- `app/(marketing)/reviews/page.tsx` — the standfirst said the examples were
  "clearly marked as placeholders"; rewritten to present them as the genuine
  reviews they are. Doc comment updated.
- `app/(marketing)/areas/[slug]/page.tsx` — the review band used to filter
  `reviews` by `review.location === parish.name` to show a town's own residents.
  Real reviews aren't town-tagged, so that filter is removed; every town shows
  the same real set under an honest "What our customers say" heading. JSON-LD
  comment updated (review markup is absent from the town node because it lives on
  the canonical business node, not because of placeholders).
- `components/home/TrustSection.tsx` — doc comment updated (reviews are genuine).
- `app/(marketing)/style-guide/page.tsx` — specimen testimonial objects updated
  to the new `date` shape; the explanatory note no longer claims `data/reviews.ts`
  doesn't exist yet.
- `components/reviews/PlaceholderReviewsNotice.tsx` is **kept**, still gated on
  the flag at each call site, so the warning would reappear everywhere at once if
  the reviews were ever pulled.

## Verification
- `tsc --noEmit` and `eslint` clean on all touched files.
- Rendered against the dev server: homepage, `/reviews` and `/areas/nelson` all
  show **zero** placeholder notices; attributions render as "November 2025",
  "October 2025", "February 2025" (month precision preserved for the two
  approximate reviews).
- Homepage JSON-LD confirmed to contain `aggregateRating`
  (`ratingValue:"5.0"`, `reviewCount:8`) and the eight `Review` objects with
  `datePublished` matching the stored precision (`"2025-11"` for the approximate
  entries, full dates otherwise).

## CLAUDE.md status
- §1 (invented testimonials) — **cleared**: reviews are real, flag is false,
  review markup is genuine and matches visible on-page content.
- §2 (fabricated hero trust claims) — **unchanged / still open**: this stage does
  not touch the hero imagery.
