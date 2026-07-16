/**
 * Turns the raw client photo intake in `gallery-intake/` into publishable
 * gallery images plus `data/gallery.ts`.
 *
 *   node scripts/process-gallery-photos.ts --dry-run   report only, writes nothing
 *   node scripts/process-gallery-photos.ts             process and write
 *   node scripts/process-gallery-photos.ts --all       include unmatched folders too
 *   node scripts/process-gallery-photos.ts --limit=20  photos per job (default 12)
 *
 * Run with bare `node` — Node 24 strips the types itself, so there is no build
 * step and no ts-node.
 *
 * SCOPE
 *
 * By default only folders resolving to a service or a town are processed. The
 * intake holds a lot of work this site does not sell — conservatory roofs,
 * rubber systems, Velux, commercial re-lining — in towns it does not claim to
 * cover, and none of it has anywhere to link to. Those folders are still
 * reported every run so they don't quietly disappear; `--all` processes them.
 *
 * ...with one exception, which is EXCLUDED_JOBS. Read that before adding a town.
 *
 * WHY THE EXIF HANDLING LOOKS PARANOID
 *
 * Every original is an iPhone shot taken at a customer's home and every one of
 * them carries GPS. Publishing a customer's coordinates is the kind of mistake
 * you only get to make once, so this script does not trust sharp's default of
 * dropping metadata — it encodes to a buffer, proves the buffer is clean, and
 * only then writes. A file that fails the check is never written at all.
 *
 * The `.rotate()` before the resize is load-bearing for the same reason. Once
 * the EXIF goes, the orientation tag goes with it, so the rotation has to be
 * baked into the pixels first or half the set publishes sideways.
 *
 * The check is format-specific by necessity — see assertNoMetadata. Changing the
 * output format means rewriting it, not reusing it: EXIF lives somewhere
 * different in every container, and a guard aimed at the wrong offset passes
 * everything.
 *
 * SORTING
 *
 * Phone filenames don't reflect shoot order (the counter wraps, and the client
 * has re-exported sets out of iCloud), so ordering is by EXIF DateTimeOriginal,
 * falling back to file mtime where EXIF is absent. Filename is the tie-break
 * only, for determinism.
 *
 * WHAT COUNTS AS A JOB
 *
 * Any directory that *directly* contains at least one still. The intake is
 * nested by category (`Workphotos/RoofingWork/TiledRoofFoulridge`), and the
 * depth is not uniform — `Workphotos/ChimneyWork` holds its photos directly
 * while `RoofingWork` holds none of its own. Keying off "has stills in it"
 * handles both without hardcoding a depth.
 */
import {
  readdir,
  readFile,
  stat,
  mkdir,
  writeFile,
  rm,
} from "node:fs/promises";
import { basename, dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import exifr from "exifr";
import sharp from "sharp";
import { parishes } from "../data/parishes.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const intakeDir = join(root, "gallery-intake");
const outputRoot = join(root, "public", "images", "gallery");
const galleryDataFile = join(root, "data", "gallery.ts");

const dryRun = process.argv.includes("--dry-run");
/** Process folders that matched neither a service nor a town as well. */
const includeUnmatched = process.argv.includes("--all");

/** Stills we process. */
const STILL_EXT = new Set([".jpg", ".jpeg", ".png", ".heic", ".heif"]);
/** Live Photo motion sidecars and clips. Counted, reported, never processed. */
const VIDEO_EXT = new Set([".mov", ".mp4"]);

/** Numeric CLI override, e.g. --quality=75. */
function numericFlag(name: string, fallback: number): number {
  const hit = process.argv.find((arg) => arg.startsWith(`--${name}=`));
  if (!hit) return fallback;
  const value = Number(hit.slice(name.length + 3));
  if (!Number.isFinite(value)) {
    throw new Error(`--${name} needs a number, got "${hit.split("=")[1]}"`);
  }
  return value;
}

/**
 * Max width for web output; portrait phone shots are narrower and stay as-is.
 * Override with --max-width=1600.
 */
const MAX_WIDTH = numericFlag("max-width", 1920);

/**
 * Output encoding. Override quality with --quality=80.
 *
 * WebP, not JPEG. These are masters rather than what visitors download —
 * next/image re-encodes to the format and size the layout asks for — so the
 * format here buys repo weight and archival fidelity, not page speed.
 *
 * `effort: 6` is libwebp's slowest, densest search (default is 4). It costs
 * encode time in a script that runs by hand, occasionally, and buys a few
 * percent for free at identical quality — the right trade here.
 *
 * NOTE: WebP's quality scale is not JPEG's. The same number is not the same
 * picture, so do not carry a JPEG quality across by muscle memory — webp:80 is a
 * visibly finer setting than jpeg:80, and costs accordingly.
 *
 * 75 comes from measuring SSIM against an unquantised reference over a spread of
 * the real set, then matching quality rather than matching the number. It scores
 * marginally above the jpeg:75 it replaces (0.958 vs 0.956) while coming out
 * ~10% smaller, so it is a strict improvement on both axes rather than a trade.
 */
const WEBP_OPTIONS = {
  quality: numericFlag("quality", 75),
  effort: 6,
} as const;

/** How many images to encode at once. sharp is native and releases the loop. */
const CONCURRENCY = 8;

/**
 * Service keywords, longest first so "guttering" is tested before "gutter" and
 * the more specific keyword wins the report line.
 *
 * A keyword matches at the start of any slug token, so "gutter" catches both
 * "gutters" and "guttering". Keywords may span tokens ("cherry-picker") — hence
 * matching against the slug rather than token-by-token.
 */
const SERVICE_KEYWORDS: { keyword: string; service: string }[] = [
  { keyword: "cherry-picker", service: "cherry-picker-hire" },
  { keyword: "guttering", service: "gutters" },
  { keyword: "gutter", service: "gutters" },
  { keyword: "inspection", service: "health-checks" },
  { keyword: "flashing", service: "chimney-repairs" },
  { keyword: "chimney", service: "chimney-repairs" },
  { keyword: "health", service: "health-checks" },
  { keyword: "slate", service: "broken-tiles" },
  { keyword: "tiles", service: "broken-tiles" },
  { keyword: "tile", service: "broken-tiles" },
  { keyword: "leak", service: "roof-leaks" },
];

/** Labels for auto alt text. Kept here rather than imported from data/services.ts,
 *  which pulls in React icon components and the `@/` alias — neither resolves
 *  under bare node.
 *
 *  The keys are service ids from services.ts and have to be kept in step with it
 *  by hand — `matchedService` in the generated gallery.ts is a foreign key
 *  against them. The values are alt-text phrasing, deliberately not that file's
 *  `formalName`, which reads as a heading rather than a description. */
const SERVICE_LABELS: Record<string, string> = {
  gutters: "Gutter work",
  "broken-tiles": "Roof tile repairs",
  "roof-leaks": "Roof leak repair",
  "chimney-repairs": "Chimney repairs",
  "cherry-picker-hire": "Cherry picker hire",
  "health-checks": "Roof health check",
};

/**
 * Max photos published per job folder. Override with --limit=20.
 *
 * Uncapped this intake writes ~400 masters and 147MB into public/ — a gallery
 * nobody reaches the end of, in a repo that then carries the weight forever.
 * Twelve frames is enough to show a job start to finish.
 *
 * The cap samples evenly across the chronological order rather than truncating
 * (see sampleEvenly), so a capped job still opens on its first frame and closes
 * on its last — the before and after are the two that matter most on a roofing
 * job, and a `slice(0, 12)` would drop the after.
 *
 * Nothing is lost by lowering this: gallery-intake/ keeps every original, so
 * changing the number is a re-run.
 */
const JOB_PHOTO_LIMIT = numericFlag("limit", 12);

/** Tokens that mean the *previous* word is a street, not a town. */
const STREET_TOKENS = [
  "road",
  "rd",
  "street",
  "st",
  "lane",
  "ln",
  "avenue",
  "ave",
  "drive",
  "way",
  "close",
] as const;

/** Matches the remainder of a slug that begins with a street word, i.e. what
 *  follows a town name that is really a street name. */
const STREET_FOLLOWS = new RegExp(`^-(?:${STREET_TOKENS.join("|")})(?:-|$)`);

/**
 * Folders that resolve to a service or a town but are deliberately NOT published.
 *
 * These are the "out by decision" folders from the stage-3b sign-off: work the
 * business really did but does not sell — conservatory roofs, industrial roofs,
 * rubber systems. Each was signed off as out, individually, the same route
 * `cherry-picker-hire` took to get in.
 *
 * They need naming explicitly because `inScope` is `service || town`, so the
 * moment data/parishes.ts added Skipton, Clitheroe, Blackpool and Preston, all
 * five of these started matching a town and would have published themselves —
 * silently reversing a decision nobody revisited, tripling the gallery, and
 * putting conservatory and industrial jobs on a site that offers neither.
 *
 * A folder listed here is reported every run under its own heading, so "out"
 * stays visible rather than becoming "forgotten". To publish one: get the
 * sign-off, then delete the line.
 */
const EXCLUDED_JOBS = new Set([
  "conservatory-roof-blackpool",
  "industrial-roof-repairs-preston",
  "kitchen-roof-clitheroe",
  "roofing-work-skipton",
  "fire-stone-rubber-roof-skipton",
]);

type JobFolder = {
  /** Path relative to gallery-intake, for reporting. */
  source: string;
  absolute: string;
  slug: string;
  title: string;
  stills: string[];
  videoCount: number;
  archiveCount: number;
};

type Matched = {
  service: string | null;
  town: string | null;
  notes: string[];
};

/** One row of the `images` array in the generated data/gallery.ts. */
type GalleryImageOut = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

const ext = (file: string) => {
  const dot = file.lastIndexOf(".");
  return dot === -1 ? "" : file.slice(dot).toLowerCase();
};

/**
 * `ConservatoryRoofBlackburn2` -> `conservatory-roof-blackburn-2`
 * `CommercialGutterRe-LiningKeighley` -> `commercial-gutter-re-lining-keighley`
 * Splits camelCase humps, acronym-to-word boundaries, and letter/digit runs.
 */
function slugify(name: string): string {
  return name
    .trim()
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1-$2")
    .replace(/([a-zA-Z])([0-9])/g, "$1-$2")
    .replace(/([0-9])([a-zA-Z])/g, "$1-$2")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();
}

function titleCase(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/** Towns from data/parishes.ts, longest slug first so multi-word names win. */
const townIndex = [...parishes]
  .map((parish) => ({ slug: parish.slug, name: parish.name }))
  .sort((a, b) => b.slug.length - a.slug.length);

/**
 * Where `townSlug` appears in `slug`, and whether each appearance is really a
 * street name.
 *
 * A town name sitting immediately before Rd/Road/Lane is a street, not the job's
 * location — `VeluxWindowsKeighleyRdColne` is a Colne job on Keighley Road.
 *
 * The lookahead matters: `(-|$)` would consume the separator and hide an
 * adjacent match. The leading `(?:^|-)` anchors to a token start, so "blacko"
 * cannot match inside "blackburn" — which it must not, because
 * `ConservatoryRoofBlackburn` is a Blackburn job and Blackburn is not a town
 * this site covers.
 */
function townOccurrences(slug: string, townSlug: string): boolean[] {
  const pattern = new RegExp(`(?:^|-)${townSlug}(?=-|$)`, "g");
  return [...slug.matchAll(pattern)].map((match) =>
    STREET_FOLLOWS.test(slug.slice(match.index + match[0].length)),
  );
}

function matchJob(slug: string): Matched {
  const notes: string[] = [];

  const services = new Set<string>();
  for (const { keyword, service } of SERVICE_KEYWORDS) {
    // Anchored to a token start, so "gutter" catches "gutters" without "tile"
    // ever matching mid-word. Multi-token keywords work for free.
    if (new RegExp(`(^|-)${keyword}`).test(slug)) {
      services.add(service);
    }
  }

  let service: string | null = null;
  if (services.size === 1) {
    service = [...services][0];
  } else if (services.size > 1) {
    notes.push(
      `service ambiguous — matched ${[...services].sort().join(" + ")}`,
    );
  }

  /**
   * A town counts only where it is named as a place. A town whose EVERY
   * appearance is a street name is discarded outright, not merely noted.
   *
   * The old code noted it and kept the match, which was survivable only because
   * none of the six towns in the retired data/locations.ts had a street twin in
   * the intake. data/parishes.ts adds Keighley — and `VeluxWindowsKeighleyRdColne`
   * then matched Keighley AND Colne, went ambiguous, and dropped to `town: null`.
   * That job has been correctly tagged Colne since the first run; expanding the
   * geography must not un-tag it.
   */
  const towns = townIndex.filter(({ slug: townSlug, name }) => {
    const occurrences = townOccurrences(slug, townSlug);
    if (occurrences.length === 0) return false;
    if (occurrences.every(Boolean)) {
      notes.push(`"${name}" here is a street name, not the town — ignored`);
      return false;
    }
    return true;
  });

  let town: string | null = null;
  if (towns.length === 1) {
    town = towns[0].slug;
  } else if (towns.length > 1) {
    notes.push(
      `town ambiguous — matched ${towns.map((t) => t.name).join(" + ")}`,
    );
  }

  return { service, town, notes };
}

async function findJobFolders(dir: string): Promise<JobFolder[]> {
  const found: JobFolder[] = [];

  const walk = async (current: string) => {
    const entries = await readdir(current, { withFileTypes: true });

    const stills = entries
      .filter((entry) => entry.isFile() && STILL_EXT.has(ext(entry.name)))
      .map((entry) => entry.name)
      .sort();
    const videoCount = entries.filter(
      (entry) => entry.isFile() && VIDEO_EXT.has(ext(entry.name)),
    ).length;
    const archiveCount = entries.filter(
      (entry) => entry.isFile() && ext(entry.name) === ".zip",
    ).length;

    if (stills.length > 0) {
      const name = basename(current);
      const slug = slugify(name);
      found.push({
        source: relative(intakeDir, current),
        absolute: current,
        slug,
        title: titleCase(slug),
        stills,
        videoCount,
        archiveCount,
      });
    } else if (archiveCount > 0) {
      // Folder whose photos are all still inside an un-extracted iCloud export.
      found.push({
        source: relative(intakeDir, current),
        absolute: current,
        slug: slugify(basename(current)),
        title: titleCase(slugify(basename(current))),
        stills: [],
        videoCount,
        archiveCount,
      });
    }

    for (const entry of entries) {
      if (entry.isDirectory()) await walk(join(current, entry.name));
    }
  };

  await walk(dir);
  return found.sort((a, b) => a.source.localeCompare(b.source));
}

type PhotoMeta = {
  /** Shot time: EXIF DateTimeOriginal, else file mtime. */
  ms: number;
  source: "exif" | "mtime";
  /** Camera that took it, e.g. "iPhone 13". Null when the file carries none. */
  camera: string | null;
};

/**
 * One EXIF read per file, for both ordering and provenance.
 *
 * A file with no camera make/model is one nobody can attest to. In this intake
 * they are UUID-named, uniformly 899x1599 and metadata-free — the shape of an
 * image received or downloaded rather than taken, so they may well be someone
 * else's copyrighted work. `background.png` on the live site is what happens
 * when that goes unchecked, so these are dropped rather than published.
 *
 * Every folder published so far is 100% single-camera, so this drops nothing
 * that has already shipped. Drops are always reported, never silent.
 */
async function readPhotoMeta(file: string): Promise<PhotoMeta> {
  let camera: string | null = null;
  try {
    const parsed = await exifr.parse(file, [
      "DateTimeOriginal",
      "Make",
      "Model",
    ]);
    const model = parsed?.Model?.trim();
    if (model) camera = model;
    const taken = parsed?.DateTimeOriginal;
    if (taken instanceof Date && !Number.isNaN(taken.getTime())) {
      return { ms: taken.getTime(), source: "exif", camera };
    }
  } catch {
    // Unreadable or absent EXIF is expected on some exports; fall through.
  }
  const stats = await stat(file);
  return { ms: stats.mtimeMs, source: "mtime", camera };
}

/**
 * Auto alt text, in descending order of what the folder name actually told us.
 *
 * Each tier only claims what was matched. The service-only tier exists because
 * falling from "Chimney repairs in Colne" straight to "Roofing work" throws away
 * a service we did resolve — and "Roofing work" is a poor description of, say,
 * an operated cherry picker. A matched town with no service still lands on the
 * generic line: "Roofing work in Colne" reads like a claim about the job that
 * the folder name never made.
 *
 * None of these describe what is in the frame, which is the standard
 * data/photos.ts holds itself to. They are a floor, not a finish.
 */
function altText(
  serviceLabel: string | null,
  townLabel: string | null,
  n: number,
): string {
  if (serviceLabel && townLabel) {
    return `${serviceLabel} in ${townLabel}, photo ${n}`;
  }
  if (serviceLabel) return `${serviceLabel}, photo ${n}`;
  return `Roofing work, photo ${n}`;
}

/**
 * Picks `limit` items spread evenly across `items`, always keeping the first and
 * last so the selection still spans the whole job start to finish.
 */
function sampleEvenly<T>(items: T[], limit: number): T[] {
  if (items.length <= limit) return items;
  if (limit <= 1) return items.slice(0, limit);
  return Array.from(
    { length: limit },
    (_, i) => items[Math.round((i * (items.length - 1)) / (limit - 1))],
  );
}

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
function assertNoMetadata(buffer: Buffer, label: string): void {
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

async function pool<T>(
  items: T[],
  limit: number,
  worker: (item: T) => Promise<void>,
) {
  let cursor = 0;
  const runners = Array.from(
    { length: Math.min(limit, items.length) },
    async () => {
      while (cursor < items.length) {
        const item = items[cursor++];
        await worker(item);
      }
    },
  );
  await Promise.all(runners);
}

async function main() {
  const heicCapable = Boolean(sharp.format.heif?.input?.buffer);
  const jobs = await findJobFolders(intakeDir);

  if (jobs.length === 0) {
    console.error(`No job folders found under ${relative(root, intakeDir)}`);
    process.exitCode = 1;
    return;
  }

  const collisions = new Map<string, string[]>();
  for (const job of jobs) {
    collisions.set(job.slug, [...(collisions.get(job.slug) ?? []), job.source]);
  }
  for (const [slug, sources] of collisions) {
    if (sources.length > 1) {
      throw new Error(`Slug collision on "${slug}": ${sources.join(", ")}`);
    }
  }

  type Entry = {
    job: JobFolder;
    matched: Matched;
    ordered: ({ file: string } & PhotoMeta)[];
    written: GalleryImageOut[];
  };

  const entries: Entry[] = [];

  for (const job of jobs) {
    const matched = matchJob(job.slug);
    // A zip alongside stills has already been extracted (`unzip -j` flattens
    // into the job folder, so its photos are the stills). A zip with no stills
    // beside it is still sealed and its job has nothing to publish.
    if (job.archiveCount > 0 && job.stills.length === 0) {
      matched.notes.push(
        `every photo is sealed in an un-extracted .zip — run: unzip -j -o "<folder>/iCloud Photos.zip" -d "<folder>"`,
      );
    }

    const heicStills = job.stills.filter((file) =>
      [".heic", ".heif"].includes(ext(file)),
    );
    if (heicStills.length > 0 && !heicCapable) {
      matched.notes.push(
        `${heicStills.length} HEIC/HEIF but this sharp build has no HEIF decoder — skipped`,
      );
    }

    const usable = job.stills.filter(
      (file) => heicCapable || ![".heic", ".heif"].includes(ext(file)),
    );

    const timed = await Promise.all(
      usable.map(async (file) => ({
        file,
        ...(await readPhotoMeta(join(job.absolute, file))),
      })),
    );

    const attributable = timed.filter((photo) => photo.camera !== null);
    const dropped = timed.length - attributable.length;
    if (dropped > 0) {
      matched.notes.push(
        `${dropped} photo${dropped === 1 ? "" : "s"} dropped — no camera metadata, provenance unconfirmable`,
      );
    }

    const cameras = [...new Set(attributable.map((photo) => photo.camera))];
    if (cameras.length > 1) {
      matched.notes.push(
        `${cameras.length} different cameras (${cameras.join(", ")}) — may be several jobs collected together`,
      );
    }

    const sorted = attributable.sort(
      (a, b) => a.ms - b.ms || a.file.localeCompare(b.file),
    );

    const ordered = sampleEvenly(sorted, JOB_PHOTO_LIMIT);
    if (sorted.length > JOB_PHOTO_LIMIT) {
      matched.notes.push(
        `capped to ${JOB_PHOTO_LIMIT} of ${sorted.length}, sampled evenly across the run`,
      );
    }

    entries.push({ job, matched, ordered, written: [] });
  }

  // ---- report -------------------------------------------------------------

  const excluded = entries.filter((e) => EXCLUDED_JOBS.has(e.job.slug));
  const considered = entries.filter((e) => !EXCLUDED_JOBS.has(e.job.slug));

  const clean = considered.filter(
    (e) => e.matched.service && e.matched.town && e.ordered.length,
  );
  const partial = considered.filter(
    (e) =>
      (e.matched.service || e.matched.town) &&
      !(e.matched.service && e.matched.town),
  );
  const unmatched = considered.filter(
    (e) => !e.matched.service && !e.matched.town,
  );

  const line = (e: Entry) => {
    const exifCount = e.ordered.filter((o) => o.source === "exif").length;
    const fallback = e.ordered.length - exifCount;
    const bits = [
      `${String(e.ordered.length).padStart(3)} photos`,
      e.matched.service ? `service=${e.matched.service}` : "service=—",
      e.matched.town ? `town=${e.matched.town}` : "town=—",
    ];
    if (fallback > 0) bits.push(`${fallback} sorted by mtime`);
    if (e.job.videoCount > 0) bits.push(`${e.job.videoCount} video skipped`);
    let out = `  ${e.job.slug.padEnd(42)} ${bits.join("  ")}`;
    for (const note of e.matched.notes) out += `\n      ! ${note}`;
    return out;
  };

  const inScope = (e: Entry) =>
    e.ordered.length > 0 &&
    !EXCLUDED_JOBS.has(e.job.slug) &&
    (includeUnmatched || Boolean(e.matched.service || e.matched.town));

  // Counted off the intake, not off `ordered` — the latter is post-cap and
  // post-drop, so reporting it here would quietly restate the cap as the size of
  // the client's photo set.
  console.log(
    `\nIntake: ${jobs.length} job folders, ${jobs.reduce((n, j) => n + j.stills.length, 0)} stills`,
  );
  console.log(
    `sharp HEIF decode: ${heicCapable ? "available" : "NOT available"}`,
  );
  console.log(`\nMATCHED CLEANLY (${clean.length})`);
  clean.forEach((e) => console.log(line(e)));
  console.log(`\nPARTIAL — one axis only (${partial.length})`);
  partial.forEach((e) => console.log(line(e)));
  console.log(
    `\nNO MATCH (${unmatched.length})${includeUnmatched ? "" : " — not processed, pass --all to include"}`,
  );
  unmatched.forEach((e) => console.log(line(e)));

  // Printed even though nothing here is processed, and NOT suppressed by --all:
  // these are out by a decision someone made, not by failing to match, so the
  // way back in is a sign-off and an edit to EXCLUDED_JOBS. Listing them every
  // run is what stops "out by decision" quietly becoming "forgotten about".
  console.log(
    `\nEXCLUDED BY DECISION (${excluded.length}) — work the site does not sell; see EXCLUDED_JOBS`,
  );
  excluded.forEach((e) => console.log(line(e)));

  const selected = entries.filter(inScope);
  console.log(
    `\nIn scope: ${selected.length} folders, ${selected.reduce((n, e) => n + e.ordered.length, 0)} images`,
  );

  if (dryRun) {
    console.log("--dry-run: nothing written.\n");
    return;
  }

  // ---- process ------------------------------------------------------------

  // The whole tree is generated, so it is rebuilt from empty rather than merged
  // into. Otherwise a folder that drops out of scope, or a job whose photo count
  // shrinks, leaves orphans behind that nothing in gallery.ts references.
  await rm(outputRoot, { recursive: true, force: true });

  for (const entry of selected) {
    const outDir = join(outputRoot, entry.job.slug);
    await mkdir(outDir, { recursive: true });

    const serviceLabel = entry.matched.service
      ? SERVICE_LABELS[entry.matched.service]
      : null;
    const townLabel = entry.matched.town
      ? (townIndex.find((t) => t.slug === entry.matched.town)?.name ?? null)
      : null;

    const tasks = entry.ordered.map((item, index) => ({ item, index }));
    const results: GalleryImageOut[] = new Array(tasks.length);

    await pool(tasks, CONCURRENCY, async ({ item, index }) => {
      const n = index + 1;
      const outName = `${entry.job.slug}-${n}.webp`;
      const label = `${entry.job.slug}/${item.file}`;

      // `info` is measured off the encoded buffer, so the dimensions recorded in
      // gallery.ts are the file's own — after .rotate() has baked the EXIF
      // orientation into the pixels and after the resize. Deriving them from the
      // input instead would publish portrait shots as landscape.
      const { data: buffer, info } = await sharp(
        await readFile(join(entry.job.absolute, item.file)),
      )
        .rotate()
        .resize({ width: MAX_WIDTH, withoutEnlargement: true })
        .webp(WEBP_OPTIONS)
        .toBuffer({ resolveWithObject: true });

      assertNoMetadata(buffer, label);
      await writeFile(join(outDir, outName), buffer);

      results[index] = {
        src: `/images/gallery/${entry.job.slug}/${outName}`,
        alt: altText(serviceLabel, townLabel, n),
        width: info.width,
        height: info.height,
      };
    });

    entry.written = results;
    console.log(
      `  wrote ${String(results.length).padStart(3)}  ${entry.job.slug}`,
    );
  }

  // ---- data/gallery.ts ----------------------------------------------------

  const withImages = entries.filter((e) => e.written.length > 0);
  const body = withImages
    .map((e) => {
      const images = e.written
        .map(
          (image) =>
            `      { src: ${JSON.stringify(image.src)}, alt: ${JSON.stringify(image.alt)}, width: ${image.width}, height: ${image.height} },`,
        )
        .join("\n");
      return [
        "  {",
        `    slug: ${JSON.stringify(e.job.slug)},`,
        `    title: ${JSON.stringify(e.job.title)},`,
        `    matchedService: ${e.matched.service ? JSON.stringify(e.matched.service) : "null"},`,
        `    matchedTown: ${e.matched.town ? JSON.stringify(e.matched.town) : "null"},`,
        `    coverImage: ${JSON.stringify(e.written[0].src)},`,
        "    images: [",
        images,
        "    ],",
        "  },",
      ].join("\n");
    })
    .join("\n");

  const file = `/**
 * GENERATED by scripts/process-gallery-photos.ts — do not edit by hand.
 * Re-run \`node scripts/process-gallery-photos.ts\` to rebuild.
 *
 * \`matchedService\` and \`matchedTown\` are parsed from the client's own intake
 * folder names. A null means the folder name did not resolve to one of the
 * services in data/services.ts or one of the towns in data/parishes.ts, and
 * the script declined to guess — resolve those by hand before the gallery
 * routes rely on them.
 *
 * Alt text here is auto-generated from the match and is placeholder-grade: it
 * states the job's service and town but does not describe what is in the frame,
 * which is the standard data/photos.ts sets for the homepage photos.
 */
export type GalleryImage = {
  src: string;
  alt: string;
  /**
   * The file's own intrinsic size, measured off the encoded output — so it is
   * post-rotation and post-resize, and portrait shots really are portrait.
   * next/image requires both for a src it cannot statically import, and they are
   * what reserve the space that stops the grid reflowing as each photo lands.
   */
  width: number;
  height: number;
};

export type GalleryJob = {
  /** URL segment under /gallery. */
  slug: string;
  title: string;
  /** Service id from data/services.ts, or null if the folder name didn't resolve. */
  matchedService: string | null;
  /** Town slug from data/parishes.ts, or null if the folder name didn't resolve. */
  matchedTown: string | null;
  coverImage: string;
  images: GalleryImage[];
};

export const galleryJobs: GalleryJob[] = [
${body}
];
`;

  await writeFile(galleryDataFile, file);
  console.log(
    `\nWrote ${relative(root, galleryDataFile)} — ${withImages.length} jobs, ${withImages.reduce((n, e) => n + e.written.length, 0)} images\n`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
