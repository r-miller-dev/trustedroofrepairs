# Stage 3b — Gallery photo pipeline

Turns the client's raw iCloud photo intake into publishable images plus
`data/gallery.ts`. Run it with **`npm run gallery:photos`**; add `--dry-run` to
report without writing.

30 job folders scanned → **14 in scope, 143 images, 54MB**.

## Where things live

| File                              | What                                                            |
| --------------------------------- | --------------------------------------------------------------- |
| `gallery-intake/`                 | **Untracked.** Phone originals off iCloud. Never committed.      |
| `scripts/process-gallery-photos.ts` | The pipeline. Bare `node` — Node 24 strips the types itself.   |
| `data/gallery.ts`                 | **Generated.** Do not hand-edit; `.prettierignore`d (see below). |
| `public/images/gallery/<slug>/`   | Published WebP masters, `<slug>-N.webp`.                         |

## The EXIF/GPS guard is the point of this script

Every original is an iPhone shot taken at a **customer's home**, and every one
carries GPS. Publishing a customer's coordinates is a mistake you get to make
once. The script therefore does not trust sharp's default of dropping metadata:
it encodes to a buffer, **proves the buffer is clean, and only then writes**. A
file that fails the check is never written at all.

**The guard is format-specific by necessity.** It walks the WebP RIFF container
looking for `EXIF`/`XMP `/`ICCP` chunks. Changing the output format means
**rewriting this guard, not reusing it** — EXIF lives somewhere different in
every container, and a guard aimed at the wrong offset passes everything.

> **Near-miss worth remembering.** The original guard scanned for JPEG's
> `Exif\0\0` APP1 header and was carried across to WebP unchanged. It only ever
> "worked" by coincidence. Worse, the version after it used `exifr` — which
> **cannot parse WebP at all** and threw on every file — behind a
> `.catch(() => null)`, so it reported clean without having looked. On data that
> is customers' home addresses. Both are why the check now fails closed on
> non-WebP input and is tested against deliberately dirty files.

`.rotate()` before the resize is load-bearing for the same reason: once the EXIF
goes, the orientation tag goes with it, so rotation has to be baked into the
pixels first or half the set publishes sideways.

## Decisions

| Decision | Reason |
| --- | --- |
| **WebP, quality 75**, effort 6 | Not what visitors download — `next/image` re-encodes on the fly regardless — so this buys repo weight and archival fidelity, not page speed. 75 was picked by measuring SSIM against an unquantised reference across the real set and **matching quality, not the number**: it scores 0.958 vs the outgoing jpeg:75's 0.956 while coming out ~10% smaller. WebP's scale is not JPEG's; don't carry a JPEG number across by muscle memory. |
| **12 photos per job** (`--limit=` to override) | Uncapped, the intake writes ~400 masters and 147MB. Twelve shows a job start to finish. |
| Cap **samples evenly**, never truncates | `sampleEvenly` always keeps the first and last frame. On a roofing job the before and after are the two frames that matter, and `slice(0, 12)` drops the after. Verified against every real folder size (2–101): first and last kept, 12 unique, gaps even to within one. |
| Order by **EXIF `DateTimeOriginal`**, then mtime, then filename | Phone filenames don't reflect shoot order — the counter wraps and the client has re-exported out of iCloud. |
| **Drop photos with no camera make/model** | UUID-named, uniformly 899×1599, metadata-free — the shape of an image *received* rather than taken, so possibly someone else's copyrighted work. `background.png` on the live site is what happens when that goes unchecked. Drops are always reported, never silent. |
| Record **`width`/`height` per image** | `next/image` requires both for a src it cannot statically import. 125 of 143 photos are portrait; without these every one would be cropped to a uniform landscape tile. Measured off the *encoded output*, so post-rotate and post-resize. |
| Default scope = **matched a service or a town** | The intake holds a lot of work this site doesn't sell and nowhere to link it. `--all` includes the rest. Out-of-scope folders are reported every run so they can't quietly disappear. |
| `data/gallery.ts` in `.prettierignore` | It's generated. Prettier only rewraps each image row onto four lines — churn against a file nobody edits, and it costs the one-line-per-image form that makes a re-run's diff readable. |

## Repo storage — a deliberate decision, not a default

The 54MB of WebP is committed as **tracked files in the main repo**: not Git LFS,
not external blob storage. WebP masters don't delta-compress either way, so LFS
wouldn't meaningfully cut storage, and its real benefit (fast lazy clones) isn't
worth anything at this project's scale. `.git` went 5.4MB → 58.4MB, i.e. ~1:1, as
expected for incompressible data.

**Trigger to revisit:** if the gallery roughly **triples** from here, move to
external storage (Vercel Blob/S3). Not before.

## Gotchas

- **Re-encoding is deterministic.** Re-running produces byte-identical files, so
  a re-run to change `gallery.ts` alone shows no image churn in git. Relied on
  when dimensions were added after the images were committed.
- **The tree is rebuilt from empty** (`rm -rf` the output root) rather than
  merged into, so a folder dropping out of scope can't orphan files.
- Slug collisions **hard-fail** the run. Job titles are therefore unique by
  construction, which `/gallery/[slug]` metadata depends on.
- `--all` would add ~192 images and roughly triple the gallery — see the storage
  trigger above. The 16 no-match folders (conservatory, industrial, Velux,
  eco/rubber; Blackburn, Blackpool, Burnley, Preston, Darwen, Skipton) are **out
  by decision**; each gets its own sign-off if it ever becomes a real offering,
  the same route `cherry-picker-hire` took.
- `cherry-picker-hire` is **not one job** — 68 frames across two phones spanning
  2019–2020. The script reports the multi-camera signal but `gallery.ts` records
  nothing that distinguishes a job from a collection, which constrains the copy
  downstream (see stage-3c).
- `allowImportingTsExtensions` in `tsconfig.json` exists for this script: bare
  `node` needs the real `.ts` extension on the import. Safe alongside `noEmit`.
