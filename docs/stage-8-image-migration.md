# Stage 8 — Image migration (legacy jobsite photos → optimised WebP masters)

Prompt 8 finally runs for real. Despite `public/images/` *looking* migrated, what
was there was a Stage 3 stopgap: 7 of the 11 non-background reference photos had
been copied in raw — byte-for-byte, unoptimised, still JPEG — and 4 were missing
entirely. `data/photos.ts` already flagged this as pending. This stage builds the
actual optimisation pipeline, migrates all 11, removes the stopgap, and repoints
the data.

The two hero backgrounds (`background.png`, `background2.png`) are **not** here and
never will be — stock studio shots with fabricated trust claims rasterised in. See
CLAUDE.md §2 and the `data/photos.ts` header. They were kept out of `legacy-raw/`
so the pipeline can't migrate them even by accident.

## What changed

### `scripts/lib/webp-metadata.ts` (new) — the shared metadata guard
- `assertNoMetadata(buffer, label)` — proves an encoded WebP carries no
  identifying metadata (EXIF / XMP / ICCP RIFF chunks) *before* it reaches disk,
  by walking the RIFF container rather than scanning for a byte pattern.
- **Extracted from the gallery pipeline, not re-written.** The gallery pipeline
  (`scripts/process-gallery-photos.ts`) already carried the fixed version of this
  guard — the earlier one scanned for JPEG's `Exif\0\0` header, which passed on a
  WebP only by the coincidence that libwebp wraps the same payload in its EXIF
  chunk, and `exifr` can't parse WebP at all (it throws on every one, clean or
  dirty, so behind a `.catch()` it would "check" without looking). Prompt 8
  explicitly said not to reintroduce that near-miss. Rather than copy the good
  guard into a second file — which is exactly how one copy silently regresses —
  it now lives in one place and both pipelines import it. The gallery pipeline's
  inline copy was deleted and replaced with the import.

### `scripts/process-legacy-images.ts` (new) — the legacy pipeline
Run with bare `node` (Node 24 strips the types; no build step, no ts-node), same
convention as the gallery pipeline. `--dry-run` reports without writing.

Per image: `.rotate()` (bakes EXIF orientation into pixels before metadata is
dropped, so nothing publishes sideways) → `.resize({ width: 1920,
withoutEnlargement: true })` (a ceiling, never an upscale — portrait/smaller
sources pass through) → `.webp({ quality: 75, effort: 6 })` (identical settings
to the gallery pipeline; next/image re-encodes downstream, so these are masters,
not final delivery) → `assertNoMetadata` before the write.

- **Deliberately unlike the gallery pipeline in one respect:** it does *not* drop
  files that lack camera metadata. In the gallery pipeline a metadata-free file is
  an unattributable download that might be someone else's work. Here the set is
  fixed, named, and already vetted as this business's own in `data/photos.ts` — so
  provenance is settled upstream and absent EXIF is expected, not a red flag.
- **Removes the Stage 3 stopgap as it goes.** After writing each WebP master, it
  removes any same-named raw copy of that image under a different extension in
  `public/images/` (e.g. the old unoptimised `.jpg`). Scoped to the source's own
  basename, so it can only ever delete the stopgap of the image it just optimised.

### `public/images/legacy-raw/` (new) — the raw originals
All 11 non-background reference photos, copied in as the pipeline's source of
truth. `background.png` / `background2.png` deliberately excluded; `.DS_Store`
left behind.

### `public/images/*.webp` — the outputs
All 11 masters written. The 7 old raw `.jpg` stopgaps deleted (by the script). The
4 previously-missing photos now present:
`photo-flat-roof-renovation-liquid-coating`,
`photo-moss-clear-moss-removal-before-after`, `photo-single-garage-roof-kit`,
`photo-stone-chimney-stack-slate-roof`.

Total: **1385 kB → 933 kB** across the set.

### `data/photos.ts`
- Repointed all 7 referenced `src` paths from `.jpg` to `.webp`.
- Header comment updated: the "Prompt 8 builds the pipeline… may re-derive" note
  and the Stage 3 stopgap description are replaced with the settled state — paths
  now point at the masters `process-legacy-images.ts` writes, re-derivable via
  `npm run legacy:images`.

### `package.json`
- New script: `"legacy:images": "node scripts/process-legacy-images.ts"`.

## Decisions worth recording

- **Service pages and the gallery page were left alone.** The original Prompt 8
  wording said to wire these legacy photos into the homepage, service pages, and
  gallery page. Only the homepage uses them — the service and gallery pages already
  have their own real per-town / per-service evidence system via `data/gallery.ts`,
  and forcing legacy photos in would undercut it. Declined as written.
- **The 4 newly-available photos are not placed anywhere yet.**
  `flat-roof-renovation-liquid-coating`, `moss-clear-moss-removal-before-after`,
  `single-garage-roof-kit`, and `stone-chimney-stack-slate-roof` are migrated and
  optimised but not referenced by any page. Where (if anywhere) they belong is a
  content decision, not a technical one — deliberately deferred rather than
  speculatively dropped into the Trust grid. Revisit during QA if wanted; not
  blocking.

## Verification

- **Metadata-free, independently checked.** Every one of the 11 masters was walked
  RIFF-chunk-by-chunk outside the pipeline (not trusting the script's own guard) —
  all clean, no EXIF/XMP/ICCP.
- **Build passes.** `next/image`'s hard-fail on a missing image is the proof that
  every repointed `data/photos.ts` path resolves.
- **Gallery pipeline unaffected** by the guard extraction — confirmed via
  `--dry-run` (14 folders, 143 images) after swapping its inline guard for the
  shared import.

## Naming note

This file is `stage-8-image-migration.md`. The earlier `stage-8-real-reviews.md`
was renamed to `stage-rv1-real-reviews.md` (commit `24102f4`) — that was RV1 in the
project doc's numbering, colliding with Prompt 8 only by accident. "Stage 8" now
refers to the actual Prompt 8 content, resolving the collision properly.
