/**
 * Rasterises the brand SVGs into the favicon set. Run with `npm run brand:icons`
 * after any change to the artwork in public/brand/.
 *
 * Outputs (all committed — this is a build-time-once step, not part of `next build`):
 *   app/favicon.ico            16 + 32 + 48, all the same artwork
 *   app/apple-icon.png         180, full-bleed square (iOS masks it itself)
 *   public/brand/icon-192.png  maskable, for the web manifest
 *   public/brand/icon-512.png  maskable, for the web manifest
 *   public/brand/logo-mark-512.png
 *                              square-safe raster for the Organization JSON-LD
 *                              `logo` field, which needs a real URL and cannot
 *                              be an SVG. Replaces the jobsite photo the old
 *                              prepare-site.js wrongly used there.
 *
 * sharp renders the SVGs; the .ico container is assembled by hand below, since
 * sharp has no .ico encoder and the format is only a header plus PNGs.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const brand = join(root, "public", "brand");

const png = (svg, size) =>
  sharp(svg, { density: 384 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toBuffer();

/**
 * Build an .ico from PNG buffers. The format is a 6-byte header, then a 16-byte
 * directory entry per image, then the image payloads. PNG payloads are legal in
 * .ico (Vista+) and every browser we care about reads them.
 */
function buildIco(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: 1 = icon
  header.writeUInt16LE(images.length, 4);

  let offset = 6 + images.length * 16;
  const entries = images.map(({ size, data }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0); // 0 means 256
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2); // palette count
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += data.length;
    return entry;
  });

  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

async function main() {
  const mark = await readFile(join(brand, "logo-mark.svg"));
  const square = await readFile(join(brand, "logo-mark-square.svg"));
  const maskable = await readFile(join(brand, "logo-mark-maskable.svg"));

  await mkdir(brand, { recursive: true });

  // An .ico carries a different image per size, but there is only one cut of the
  // mark, so every entry is the same artwork rasterised at its own size rather
  // than a different drawing. The square and maskable files below are not cuts
  // either — same artwork, different platform crop.
  const icoImages = await Promise.all(
    [16, 32, 48].map(async (size) => ({ size, data: await png(mark, size) })),
  );
  await writeFile(join(root, "app", "favicon.ico"), buildIco(icoImages));

  await writeFile(join(root, "app", "apple-icon.png"), await png(square, 180));
  await writeFile(join(brand, "icon-192.png"), await png(maskable, 192));
  await writeFile(join(brand, "icon-512.png"), await png(maskable, 512));
  await writeFile(join(brand, "logo-mark-512.png"), await png(mark, 512));

  console.log("Wrote favicon set:");
  console.log("  app/favicon.ico            (16, 32, 48)");
  console.log("  app/apple-icon.png         (180)");
  console.log("  public/brand/icon-192.png  (maskable)");
  console.log("  public/brand/icon-512.png  (maskable)");
  console.log("  public/brand/logo-mark-512.png");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
