/**
 * Shared WebP metadata guard for the image pipelines.
 *
 * Both scripts/process-gallery-photos.ts (customer iPhone shots, every one
 * carrying GPS) and scripts/process-legacy-images.ts (the live site's own
 * photos) encode to WebP and must prove the output carries nothing identifying
 * before it reaches disk. The guard lives here so there is exactly one of it —
 * the gallery version was fixed once (see below) and a second, copied guard is
 * exactly how that fix quietly regresses in the other pipeline.
 */

/** RIFF chunks that can carry identifying data out of a WebP. */
const WEBP_METADATA_CHUNKS = new Set(["EXIF", "XMP ", "ICCP"]);

/**
 * Proves an encoded WebP carries no metadata before it is allowed to reach disk.
 *
 * This walks the RIFF container rather than scanning for a byte pattern. The
 * scan this replaces looked for JPEG's `Exif\0\0` APP1 header, which a WebP has
 * no reason to contain — it only worked because libwebp happens to wrap the same
 * payload inside its EXIF chunk. A guard that passes by coincidence is one that
 * stops guarding the moment an encoder changes its mind.
 *
 * exifr is deliberately not used here: it does not read WebP and throws
 * "Unknown file format" on every one, clean or filthy. Behind the `.catch()`
 * that guard needs, it would report success without having looked — the exact
 * shape of a check that quietly stops checking.
 *
 * A WebP is: "RIFF" u32(size) "WEBP", then FourCC/u32-size/payload chunks, each
 * padded to an even length.
 */
export function assertNoMetadata(buffer: Buffer, label: string): void {
  if (
    buffer.length < 12 ||
    buffer.toString("ascii", 0, 4) !== "RIFF" ||
    buffer.toString("ascii", 8, 12) !== "WEBP"
  ) {
    throw new Error(`${label}: not a WebP — cannot verify it is metadata-free`);
  }

  let offset = 12;
  while (offset + 8 <= buffer.length) {
    const fourCC = buffer.toString("ascii", offset, offset + 4);
    const size = buffer.readUInt32LE(offset + 4);
    if (WEBP_METADATA_CHUNKS.has(fourCC)) {
      throw new Error(`${label}: output still carries a "${fourCC}" chunk`);
    }
    // Guard against a malformed size walking us off the end or looping forever.
    if (size > buffer.length) {
      throw new Error(`${label}: malformed WebP chunk "${fourCC}"`);
    }
    offset += 8 + size + (size % 2);
  }
}
