# Stage 6b — the nav pages (/reviews, /faq, /about)

The rest of Prompt 6's nav group. Stage 6 shipped `/contact` and left `/about`,
`/faq` and `/reviews` still 404ing in the header — this closes that, so every nav
item resolves. Built now, before Prompt 7 sitemaps "every static page", so the
static surface is complete when the SEO spine goes in.

Nothing new is invented on any of the three. Each page is assembled from facts
already established elsewhere on the site; where the fact isn't confirmed, the
page says nothing rather than reaching for filler.

## Where things live

| File                                             | What                                                                    |
| ------------------------------------------------ | ----------------------------------------------------------------------- |
| `components/reviews/PlaceholderReviewsNotice.tsx`| Extracted "not real reviews" notice — one copy for homepage + /reviews. |
| `components/home/TrustSection.tsx`               | Now renders the shared notice instead of its own inline copy.           |
| `app/(marketing)/reviews/page.tsx`               | /reviews. Same data + notice as the homepage band; no rating schema.    |
| `app/(marketing)/faq/page.tsx`                   | /faq. 8 site-level FAQs, sourced; FAQPage + Breadcrumb JSON-LD.         |
| `app/(marketing)/about/page.tsx`                 | /about. Honest positioning; reuses `PromiseSection`; AboutPage schema.  |
| `app/sitemap.ts`                                 | Adds the three routes; SCOPE note updated.                              |
| `components/site/SiteHeader.tsx`                 | Comment corrected — none of the nav hrefs 404 any more.                 |

The footer already linked `/about` and `/faq` (two live broken links since Stage
3); those now resolve as a side effect. `/reviews` is header-only.

## /reviews — an honest extension, not a bigger experience

The three homepage testimonials are placeholder (`data/reviews.ts`, CLAUDE.md).
The brief for /reviews was explicit: use the **exact same** placeholder treatment,
don't build a fuller experience that implies more content than exists, and make
the page and homepage update **together** when real reviews land — not drift into
two states.

- **One data source, one warning.** Both surfaces read the same `reviews` array
  and `reviewsArePlaceholder` flag (already shared), and now the same
  `PlaceholderReviewsNotice`. The warning copy previously lived inline in
  `TrustSection`; a second hand-copied warning on /reviews would have been exactly
  the drift the brief warns against, so it was extracted to one component. The day
  the flag goes false, the notice disappears from both at once.
- **No `Review` / `AggregateRating` JSON-LD** — verified absent in the built HTML.
  Only a BreadcrumbList. Fabricated rating markup is what turns a copy problem into
  a Google manual action and a CMA matter (CLAUDE.md).
- **The standfirst doesn't oversell.** It doesn't frame the invented quotes as
  genuine feedback; it says real reviews will be published here as they're
  collected. The transparency is the pitch.

## /faq — every answer traces to something already on the site

8 questions, each sourced: areas covered (`parishes.ts`/`/areas`), what jobs we do
(`services.ts`), free quotes and "what happens next" (the contact page), response
time (contact page's "within a couple of hours"), no minimum job (the service
layout / promise), how to get in touch, tidy-up (the Promise section), and cherry
picker hire.

- **One string feeds page + schema.** Each item's `answer` is a plain string used
  verbatim in both the `<details>` block and the FAQPage JSON-LD, so they can't
  drift. Links are a separate field, rendered under the answer and omitted from
  the schema (which is plain text).
- **FAQPage markup is legitimate** — real Q&A, no review/rating — unlike anything
  CLAUDE.md rules out. The disclosure UI reuses the service pages' native
  `<details>` pattern.
- The "no minimum job" answer is scoped to "the towns around us", not blanket —
  the Tier-4 extendedReach towns turn small jobs away, and the FAQ shouldn't
  contradict that.

## /about — the page most tempted to lie, and doesn't

The standing rule (CLAUDE.md, `data/service-content.ts`, `data/photos.ts`): no
founding date, no years-established figure, no "fully insured", no accreditation
that isn't confirmed. An about page is where a trades site reaches for all four,
so this one is written around their absence rather than pretending they're
pending.

- **What it says, all sourced:** Colne-based; a small-jobs specialist by choice;
  covers Pendle + surrounds (`parishes.length` towns); real work in the gallery
  (`galleryJobs.length` jobs); the five services; and the site's own promises.
- **The promises are the same component** the homepage uses (`PromiseSection`), so
  there's one copy of them.
- **The one certification** mentioned is the cherry-picker operator's, stated
  exactly as on `/cherry-picker-hire` — "IPAF/CSCS as applicable", for operating
  that machine — with an explicit line that it is **not** a general roofing
  accreditation. The two are deliberately not blurred.
- One paragraph openly declines the usual claims ("we're not going to tell you
  we've been going a certain number of years or wave accreditation logos…") — the
  honesty is load-bearing, not incidental.
- JSON-LD is AboutPage + Breadcrumb only: no `foundingDate`, no
  `yearsInOperation`, no rating, no accreditation id — none exist as fact to
  assert. Verified in the built HTML.

## Sitemap

All three added. `/about` and `/faq` at 0.6 (core informational, yearly), and
`/reviews` at 0.5/monthly. `/reviews` is indexable despite placeholder content
**because** the page is honest about it and emits no fake structured data — the
SCOPE note in `sitemap.ts` records why. `lastModified` still omitted site-wide.

## Verification

`tsc --noEmit` clean, `eslint` clean, `next build` green — all three prerender as
static (`○`). Built-HTML checks: /reviews carries the notice and no Review/Rating
schema; /faq emits FAQPage with 8 Questions; /about carries no
"established"/"years"/"fully insured" copy.
