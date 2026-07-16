@AGENTS.md

# Pre-launch blockers — do not let these ship

One blocker remains live (§2). §1 is resolved and kept below as a record of what
the fix was and why, so it can't quietly regress.

## 1. The homepage testimonials are invented — RESOLVED

**Was:** `data/reviews.ts` held three testimonials (Dave T./Colne, Sarah
M./Trawden, John P./Foulridge) the client had confirmed were **placeholder** —
inherited from the live site, which did not make them real. They were kept only
so the Trust section could be designed against realistic content, behind a
`reviewsArePlaceholder` flag that drove a visible on-page notice (in production
too, because a warning that hides itself in prod is a warning that ships) and
gated the `Review` / `AggregateRating` JSON-LD off — fake structured data turns a
copy problem into a Google manual action.

**Now:** the placeholders are replaced with the client's complete set of real,
attributable reviews and `reviewsArePlaceholder` is `false`. That one flag still
drives all three surfaces together (the on-page notice, and the `review` +
`aggregateRating` JSON-LD in `lib/seo.ts`), so they cannot drift apart — and it is
the switch a future editor flips back if the reviews are ever pulled. The header
comment in `data/reviews.ts` is the authoritative record of the sourcing and the
date-precision handling. Do not re-introduce the placeholder array.

## 2. The live hero images carry fabricated trust claims

`reference/images/background.png` and `background2.png` are **not migrated, and
must not be**. Both are a stock studio shot of a model in a blue hard hat on a
grey seamless backdrop — not this business's team. No licence or provenance
information exists anywhere in `reference/`.

`background2.png` (the live **mobile** hero, so it is what most visitors see) is
worse: it has claims rasterised into the pixels —

- "20+ Years Experience" — the founding date is still an open TODO, and §0 of the
  rebuild plan says do not invent one
- "Fully Insured" — unverified
- a **Trustpilot "Excellent" badge citing 2,465 reviews** — apparently invented,
  and using Trustpilot's branding

Because the claims are baked into the image they cannot be cropped out. The
homepage uses genuine jobsite photos instead — see `data/photos.ts`, which
records which files are trusted and why.

This one is live right now on the client's real site. Fake reviews and ratings
have been banned in the UK since the DMCC Act 2024 provisions commenced in April
2025, and liability sits with the trader. Getting it taken down is more urgent
than the rebuild.
