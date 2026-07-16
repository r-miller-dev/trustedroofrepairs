/**
 * Optimises the live site's own jobsite photos for the rebuild.
 *
 *   node scripts/process-legacy-images.ts --dry-run   report only, writes nothing
 *   node scripts/process-legacy-images.ts             process and write
 *
 * Run with bare `node` — Node 24 strips the types itself, so there is no build
 * step and no ts-node, same as scripts/process-gallery-photos.ts.
 *
 * WHAT THIS IS
 *
 * The 11 non-background photos carried over from the live site (see
 * data/photos.ts for their provenance) live raw in public/images/legacy-raw/.
 * This resizes them to a sane web width and re-encodes them to WebP masters in
 * public/images/, which is what data/photos.ts points at and next/image serves
 * from. The Stage 3 stopgap copied seven of them into public/images/ raw and
 * unoptimised; this replaces that.
 *
 * NOT THE HERO BACKGROUNDS. background.png and background2.png are a stock studio
 * shot with fabricated trust claims rasterised in, and are deliberately absent
 * from legacy-raw/ — see CLAUDE.md §2 and data/photos.ts. This script only ever
 * sees what was copied into legacy-raw/, so it cannot migrate them by accident.
 *
 * WHY THE METADATA GUARD, WHEN THESE ARE ALREADY CLEAN
 *
 * These particular files were stripped on their way out of the old site and
 * carry no EXIF or GPS today. The guard still runs on every output, because
 * "clean right now" is a fact about the current files, not a property of the
 * pipeline — the next photo dropped into legacy-raw/ might be a straight
 * off-the-phone shot with coordinates, and by then nobody is thinking about it.
 * The guard is shared with the gallery pipeline (scripts/lib/webp-metadata.ts)
 * precisely so both paths fail the same way rather than one quietly not checking.
 *
 * The `.rotate()` before the resize bakes any EXIF orientation into the pixels
 * before the metadata is dropped, so nothing publishes sideways — same reason as
 * the gallery pipeline.
 *
 * UNLIKE the gallery pipeline, this does NOT drop files that lack camera
 * metadata. There, a metadata-free file is an unattributable download that may
 * be someone else's work. Here the set is fixed, named, and already vetted as
 * this business's own in data/photos.ts — so provenance is settled upstream and
 * absent EXIF is expected, not a red flag.
 */
import { readdir, readFile, writeFile, rm, stat } from "node:fs/promises";
import { basename, dirname, extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { assertNoMetadata } from "./lib/webp-metadata.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = join(root, "public", "images", "legacy-raw");
const outputDir = join(root, "public", "images");

const dryRun = process.argv.includes("--dry-run");

/** Source formats sharp can decode here. Anything else in legacy-raw/ is skipped
 *  and reported rather than silently ignored. */
const SOURCE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);

/**
 * Max width for web output. Portrait/smaller sources stay as-is —
 * `withoutEnlargement` means this is a ceiling, never an upscale.
 */
const MAX_WIDTH = 1920;

/**
 * Same encoding as the gallery pipeline (WebP, quality 75, densest search). See
 * scripts/process-gallery-photos.ts for why 75, and why the number is not a JPEG
 * quality carried across. next/image re-encodes downstream, so these are masters.
 */
const WEBP_OPTIONS = { quality: 75, effort: 6 } as const;

function kb(bytes: number): string {
  return `${Math.round(bytes / 1024)}kB`;
}

async function main() {
  let entries: string[];
  try {
    entries = await readdir(sourceDir);
  } catch {
    console.error(
      `No source directory at ${relative(root, sourceDir)} — copy the ` +
        `non-background reference photos into it first.`,
    );
    process.exitCode = 1;
    return;
  }

  const sources = entries
    .filter((name) => SOURCE_EXT.has(extname(name).toLowerCase()))
    .sort();
  const skipped = entries.filter(
    (name) => !SOURCE_EXT.has(extname(name).toLowerCase()),
  );

  if (sources.length === 0) {
    console.error(`No images found in ${relative(root, sourceDir)}`);
    process.exitCode = 1;
    return;
  }

  console.log(
    `\n${sources.length} source image${sources.length === 1 ? "" : "s"} in ${relative(root, sourceDir)}` +
      (skipped.length ? ` (${skipped.length} non-image skipped)` : ""),
  );
  for (const name of skipped) console.log(`  skip (not an image)  ${name}`);

  let totalIn = 0;
  let totalOut = 0;

  for (const name of sources) {
    const outName = `${basename(name, extname(name))}.webp`;
    const inPath = join(sourceDir, name);
    const outPath = join(outputDir, outName);

    const input = await readFile(inPath);
    // `info` is measured off the encoded buffer, so any reported dimensions are
    // post-rotation and post-resize — the file's own, not the source's.
    const { data: buffer, info } = await sharp(input)
      .rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp(WEBP_OPTIONS)
      .toBuffer({ resolveWithObject: true });

    assertNoMetadata(buffer, name);

    totalIn += input.length;
    totalOut += buffer.length;

    const arrow = name === outName ? "" : ` -> ${outName}`;
    console.log(
      `  ${dryRun ? "would write" : "wrote"}  ${name}${arrow}` +
        `  ${info.width}x${info.height}  ${kb(input.length)} -> ${kb(buffer.length)}`,
    );

    if (dryRun) continue;

    await writeFile(outPath, buffer);

    // Replace the Stage 3 stopgap: a same-named raw copy of this photo under a
    // different extension (e.g. the unoptimised .jpg) is the exact file this
    // WebP master supersedes. Scoped to this source's own basename, so it can
    // only ever remove the stopgap of the image it just optimised.
    const stopgapExt = extname(name).toLowerCase();
    if (stopgapExt !== ".webp") {
      const stopgap = join(outputDir, name);
      try {
        await stat(stopgap);
        await rm(stopgap);
        console.log(`         removed stopgap  ${name}`);
      } catch {
        // No stopgap for this one — nothing to replace.
      }
    }
  }

  console.log(
    `\n${dryRun ? "Would optimise" : "Optimised"} ${sources.length} image${sources.length === 1 ? "" : "s"} into ${relative(root, outputDir)}/ — ${kb(totalIn)} -> ${kb(totalOut)}${dryRun ? " (nothing written)" : ""}\n`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
