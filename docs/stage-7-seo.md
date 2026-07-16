# Stage 7 — SEO infrastructure (metadata spine, robots, JSON-LD, icons)

Prompt 7 owns the site's SEO plumbing. This stage adds the pieces that were
deferred here from earlier prompts (the sitemap and `metadataBase` were built
ahead in 3c) and unifies the per-page metadata that had grown by hand.

## What changed

### `lib/seo.ts` (new) — the metadata spine
- **`buildMetadata()`** — one helper that shapes every page's `Metadata`:
  canonical (via `alternates.canonical`, relative, resolved by `metadataBase`),
  a complete `openGraph` block (`type`, `siteName`, `locale: en_GB`, title,
  description, url, image) and a `twitter` `summary_large_image` card. Pages pass
  only their authored `title`/`description` (+ optional `ogTitle`/`ogDescription`
  where the social copy differs, `images` for a page-specific share image,
  `absoluteTitle`, `robots`).
  - The static OG fields are set **per page** rather than only in the root
    layout, because Next replaces `openGraph` wholesale on child segments rather
    than deep-merging — a partial layout block would be dropped.
- **`defaultShareImage`** — the default social image is a real jobsite photo
  (`heroPhoto`, 1024×768), not a branded card with baked-in claims. Honest and
  sidesteps the CLAUDE.md hero problem. A branded 1200×630 card can replace it
  later without touching call sites.
- **`businessJsonLd`** — the single `RoofingContractor` (LocalBusiness subtype)
  node. `logo` is the real brand mark (`/brand/logo-mark-512.png`), not a jobsite
  photo (the live site's mistake); `image` is the jobsite photo. `areaServed` is
  every town from `data/parishes.ts` whose `copyTone` is `"local"` — i.e. Tiers 1,
  2 and 3, the routine local patch — which is **29** `City` entries. The only
  towns excluded are the **2** Tier-4 `extendedReach` towns (Blackpool, Preston).
  It is filtered off `copyTone`, not a hardcoded tier cutoff, so moving a town
  between tiers updates the schema without a second edit here. **No `review` /
  `aggregateRating`** while the testimonials are placeholder (CLAUDE.md) — since
  resolved in Stage 8, once the reviews became real. Verified absent from the
  built HTML sitewide at Stage 7.

### `app/layout.tsx`
- Renders `businessJsonLd` once (in `<body>`), so it appears on every route.
- Adds site-wide `openGraph`/`twitter` defaults as a safety net.

### `app/robots.ts` (new)
- `User-Agent: *`, `Allow: /`, `Disallow: /style-guide`, `Sitemap:` absolute.
- `/thank-you` is **not** disallowed — its `noindex` meta does that job, and a
  robots block would stop crawlers reading the tag. It's simply absent from the
  sitemap.

### `app/manifest.ts` (new)
- Wires the two Prompt-2 icons the file conventions don't cover
  (`icon-192`/`icon-512` + maskable mark), with brand colours from the tokens.
  The favicon/icon/apple-icon set itself is already wired by `app/favicon.ico`,
  `app/icon.svg`, `app/apple-icon.png`.

### Pages routed through `buildMetadata`
Home, about, gallery, gallery/[slug], services overview, service pages
(`servicePageMetadata`), town-service pages (`townServiceMetadata`), areas hub,
areas/[slug], contact, reviews, faq, thank-you, cherry-picker-hire. Authored
title/description strings are unchanged; only the plumbing is centralised.
- **contact** — its inline `LocalBusiness` node was removed; the page now
  references the shared business node by `@id` (`ContactPage.mainEntity`), so
  there is one definition instead of a second, drift-prone copy.

## Sitemap
Confirmed against the real route tree — no changes needed. 214 URLs: home,
/services, /contact, about/faq/reviews, 6 service pages (5 listed + cherry-picker),
155 town-service pages, /areas + 31 towns, /gallery + 14 job pages.
`/style-guide` and `/thank-you` are correctly absent.

## Verification
`tsc --noEmit` clean, `eslint` clean, `prettier --check` clean, `next build`
green. Inspected the prerendered HTML: canonical/OG/twitter/icon tags correct;
default share image on plain pages, page-specific images on cherry-picker and
gallery detail; `RoofingContractor` node present once per page with 29
`areaServed` cities; `/thank-you` `noindex`; robots.txt and manifest.webmanifest
emit as expected; no `review`/`aggregateRating` markup anywhere (Stage 7 state;
see Stage 8 for the real-reviews follow-up).

## Note — `areaServed` count verified from the running data (2026-07-16)

An earlier report described the `areaServed` split inconsistently ("Tiers 1-3
(29 towns)" alongside "excludes only the 3 Tier-4 towns" — which sums to 32, not
the 31-town total). Rather than trust the prose, the numbers were computed by
running the exact `businessJsonLd.areaServed` expression from
[`lib/seo.ts`](../lib/seo.ts) (`parishes.filter(p => p.copyTone === "local")`)
against the live `data/parishes.ts`:

- **Total parishes: 31**
- **`areaServed.length`: 29** (`copyTone === "local"` = Tiers 1, 2, 3)
- **Tier 4 / `extendedReach`: 2** — Blackpool (45mi), Preston (28mi)
- 29 + 2 = 31 ✓

So the correct figures are **29 included / 2 excluded**. The "3 Tier-4 towns" in
the earlier report was wrong — Tier 4 is 2 towns. (The stale "19" in this doc's
original draft was from when `areaServed` was Tier 1 + Tier 2 only; the filter is
now `copyTone === "local"`, which also includes Tier 3.)
