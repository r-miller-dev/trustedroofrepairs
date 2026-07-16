/**
 * Jobsite photos carried over from the live site.
 *
 * PROVENANCE — read before adding to this file.
 *
 * These are the live site's own jobsite photos: phone-camera shots of real
 * stone and brick housing of the kind found around Pendle, showing actual
 * damage and actual work. The rebuild plan (§5) treats them as genuine assets
 * and says to keep them, and nothing about them suggests stock.
 *
 * The two files NOT here are deliberate omissions. `background.png` and
 * `background2.png` — the live site's desktop and mobile hero backdrops — are a
 * stock studio shot of a model in a blue hard hat against a grey seamless
 * backdrop. `background2.png` additionally has fabricated trust claims
 * rasterised into it ("20+ Years Experience", "Fully Insured", and a Trustpilot
 * "Excellent" badge citing 2,465 reviews). None of that is substantiated; the
 * years-established figure is still an open TODO in the rebuild plan, and the
 * Trustpilot rating appears to be invented outright. They must not be migrated,
 * and because the claims are baked into the pixels they cannot be salvaged by
 * cropping. See PROJECT-REBUILD-trustedroofrepairs.md §5 and the open TODOs.
 *
 * Alt text describes only what is visibly in the frame. It does not claim a
 * town, a date, or that a given photo is this business's own work, because none
 * of that is recorded anywhere in `reference/`.
 *
 * These paths point at the optimised WebP masters that
 * scripts/process-legacy-images.ts writes into public/images/ from the raw
 * originals in public/images/legacy-raw/. Re-run that script (`npm run
 * legacy:images`) to re-derive the files; the paths and alt text here are the
 * stable part. The Stage 3 stopgap — seven of these copied into public/images/
 * raw and unoptimised, four missing entirely — is gone.
 */
export type Photo = {
  src: string;
  alt: string;
};

/** Hero. Sound, finished roofwork rather than damage — the outcome, not the problem. */
export const heroPhoto: Photo = {
  src: "/images/photo-roof-ridge-tiles.webp",
  alt: "Ridge tiles bedded in along the top of a pitched clay-tiled roof, with terraced houses and trees behind.",
};

/** The Promise band's supporting photo. */
export const promisePhoto: Photo = {
  src: "/images/photo-gutter-cleaning-maintenance.webp",
  alt: "A gloved hand lifting a clump of wet leaves and moss out of a plastic gutter.",
};

/** The "kind of jobs we do" grid in the Trust section. */
export const workPhotos: Photo[] = [
  {
    src: "/images/photo-broken-slate-roof-tile.webp",
    alt: "A cracked slate sitting out of line on an otherwise sound slate roof.",
  },
  {
    src: "/images/photo-ceiling-leak-water-damage.webp",
    alt: "Water running through a split in a plaster ceiling and down the wall below it.",
  },
  {
    src: "/images/photo-stone-chimney-lead-flashing-roof.webp",
    alt: "A stone chimney stack with lead flashing worked in around its base on a slate roof.",
  },
  {
    src: "/images/photo-broken-clay-roof-tiles-damaged-guttering.webp",
    alt: "An older clay-tiled roof with several slipped and broken tiles near the eaves.",
  },
  {
    src: "/images/photo-leaking-gutter-brick-wall.webp",
    alt: "Water escaping from a leaking gutter joint and staining the brickwork underneath.",
  },
];
