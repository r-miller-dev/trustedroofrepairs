@AGENTS.md

# Pre-launch blockers — do not let these ship

Two things on this site are not true. Both are inherited from the live site, both
are known, and neither may go live in the rebuild.

## 1. The homepage testimonials are invented

`data/reviews.ts` holds three testimonials (Dave T./Colne, Sarah M./Trawden,
John P./Foulridge) that the client has confirmed are **placeholder**. They are on
the live site today; that does not make them real.

They are kept only so the Trust section can be designed against realistic
content. `reviewsArePlaceholder` in that file drives a visible on-page notice —
in production, not just in dev, because a warning that hides itself in prod is a
warning that ships. Setting it false is the same edit as putting real reviews in.

**Prompt 7 must not emit `Review` or `AggregateRating` JSON-LD while that flag is
true.** Fake structured data turns a copy problem into a Google manual action.

To clear: source real, attributable reviews from the Google Business Profile or
Facebook, replace the array, set the flag false.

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
