import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { absoluteUrl } from "@/lib/design-tokens";
import { buildMetadata } from "@/lib/seo";
import { galleryJobs, type GalleryJob } from "@/data/gallery";
import { parishBySlug } from "@/data/parishes";
import { services } from "@/data/services";
import { CtaBand } from "@/components/site/CtaBand";
import { ArrowRightIcon } from "@/components/ui/icons";

/**
 * One job's full photo set.
 *
 * Photos stay in the order data/gallery.ts lists them, which is the order they
 * were taken (EXIF DateTimeOriginal — see the processing script). That order is
 * the only narrative the page has: the 12-photo cap is deliberately sampled to
 * keep the first and last frame, so a job still opens on what it looked like and
 * closes on what it looked like afterwards. Nothing here labels them "before"
 * and "after", because the intake doesn't record that and it isn't ours to
 * assume — the sequence says it without claiming it.
 */

/** Only these 14 slugs exist; anything else is a 404 rather than a render. */
export const dynamicParams = false;

export function generateStaticParams() {
  return galleryJobs.map((job) => ({ slug: job.slug }));
}

const findJob = (slug: string) => galleryJobs.find((job) => job.slug === slug);

/** Formal service name for a matched id, e.g. "Chimney & Flashing Repairs". */
function serviceName(id: string | null): string | null {
  if (!id) return null;
  return services.find((service) => service.id === id)?.formalName ?? null;
}

function townName(slug: string | null): string | null {
  if (!slug) return null;
  return parishBySlug(slug)?.name ?? null;
}

const photoCount = (job: GalleryJob) =>
  `${job.images.length} photo${job.images.length === 1 ? "" : "s"}`;

/**
 * One sentence describing the job, for the metadata description and the JSON-LD.
 * Not used on the page itself, where the heading and the chips already say the
 * service and the town.
 *
 * Each branch claims strictly what the folder name resolved to and no more — a
 * job with no service match is never described as roofing of a particular kind.
 * The service name keeps its own casing rather than being lowercased into the
 * sentence: "a slipped & broken tile repairs job" is not English, and these are
 * proper names of the services as data/services.ts states them.
 *
 * Note what is NOT said: that these photos are one job. Thirteen of the fourteen
 * folders are, but `cherry-picker-hire` is a portfolio the client accumulated
 * across two phones between 2019 and 2020 — already flagged in the project log —
 * and gallery.ts records nothing that lets this page tell the two apart. So the
 * wording stays true of both. It costs a preposition and claims nothing false.
 */
function jobSummary(job: GalleryJob): string {
  const service = serviceName(job.matchedService);
  const town = townName(job.matchedTown);
  const count = photoCount(job);

  if (service && town) return `${service} in ${town} — ${count}.`;
  if (service) return `${service} — ${count}.`;
  // Not "Roofing work in Trawden": the town matched but the trade didn't, and
  // naming one anyway is a guess. It would also be wrong here — `dryrods-trawden`
  // is a damp-proofing product, not a roof. The processing script's altText makes
  // the same call for the same reason; this is that rule, kept.
  if (town) return `A job in ${town} — ${count}.`;
  return `${count} of our work.`;
}

export async function generateMetadata({
  params,
}: PageProps<"/gallery/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const job = findJob(slug);
  if (!job) return {};

  const service = serviceName(job.matchedService);

  /**
   * Led by the job title, because that is the only thing that makes this
   * description unique. Four of the fourteen folders resolve to the same service
   * and the same photo count, so a summary-led description gives all four of
   * them "Gutter Cleaning & Repairs — 12 photos." verbatim. The folder title is
   * what tells them apart — it is unique by construction, the processing script
   * hard-fails on a slug collision.
   */
  const description = `${job.title}. ${jobSummary(job)} Real photos of our own work, taken on site.`;

  return buildMetadata({
    title: service ? `${job.title} — ${service}` : job.title,
    description,
    path: `/gallery/${job.slug}`,
    // The social title stays led by the job title alone; the service suffix in
    // the <title> is for the SERP, not the share card.
    ogTitle: `${job.title} | Trusted Roof Repairs`,
    images: [
      {
        url: job.coverImage,
        width: job.images[0].width,
        height: job.images[0].height,
        alt: job.images[0].alt,
      },
    ],
  });
}

export default async function GalleryJobPage({
  params,
}: PageProps<"/gallery/[slug]">) {
  const { slug } = await params;
  const job = findJob(slug);
  if (!job) notFound();

  const service = serviceName(job.matchedService);
  const town = townName(job.matchedTown);

  /**
   * ImageGallery + ImageObject, describing only the photos.
   *
   * Deliberately no `datePublished`/`dateCreated`: the shoot dates exist in the
   * originals' EXIF but are not carried into gallery.ts, and §0 of the rebuild
   * plan is explicit that dates are not to be invented. No review or rating
   * markup either — see CLAUDE.md; the testimonials are still placeholder and
   * fake structured data is what turns a copy problem into a manual action.
   */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: job.title,
    description: jobSummary(job),
    url: absoluteUrl(`/gallery/${job.slug}`),
    image: job.images.map((image) => ({
      "@type": "ImageObject",
      contentUrl: absoluteUrl(image.src),
      caption: image.alt,
      width: image.width,
      height: image.height,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        // `<` is escaped because a "</script>" appearing in any string would
        // otherwise close this tag early. Nothing in gallery.ts contains one
        // today — it is generated from folder names — but that is a property of
        // the current data, not a guarantee about it.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="pt-band-sm pb-band-sm bg-limestone-50">
        <div className="mx-auto max-w-6xl px-4">
          <nav aria-label="Breadcrumb" className="mb-6">
            <Link
              href="/gallery"
              className="text-ink-500 hover:text-brand-800 inline-flex items-center gap-2 text-sm font-semibold transition-colors"
            >
              <ArrowRightIcon className="h-4 w-4 rotate-180" />
              All our work
            </Link>
          </nav>

          <h1 className="text-display-sm">{job.title}</h1>
          <div className="rule-pitch mt-3 h-1 w-16 rounded-full" />

          {/* The photo count and the ordering, not the service and town — the
              chips below carry those, and the heading already names the job.
              "from this job" is deliberately absent; see jobSummary. */}
          <p className="text-ink-500 mt-4 max-w-2xl text-lg">
            {photoCount(job)}, in the order they were taken.
          </p>

          {/* The matched service and town are shown as plain text, NOT links.
              data/services.ts carries a live warning about exactly this: its
              cherry-picker-hire entry has an `href` pointing at a page Prompt
              CP1 hasn't built, so linking `matchedService` -> `service.href`
              here would ship a broken link the moment this page renders. The
              cross-links onto service and town pages are Prompt 4/5's job, once
              those routes exist. */}
          {(service || town) && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {service && (
                <li className="border-limestone-200 text-ink-700 rounded-full border bg-white px-3 py-1 text-sm font-semibold">
                  {service}
                </li>
              )}
              {town && (
                <li className="border-limestone-200 text-ink-700 rounded-full border bg-white px-3 py-1 text-sm font-semibold">
                  {town}
                </li>
              )}
            </ul>
          )}
        </div>
      </section>

      <section className="pb-band bg-white pt-12" aria-label="Job photos">
        <div className="mx-auto max-w-6xl px-4">
          {/* Justified rows, not a fixed grid.

              These photos are mixed orientation — 125 portrait to 18 landscape
              overall, and six of the fourteen jobs mix the two within one set. A
              fixed-column grid at natural heights leaves a landscape shot
              sitting in a column sized for a portrait one, i.e. a half-empty
              cell; cropping them all to one tile instead would take the actual
              repair out of frame, which on the page whose whole job is evidence
              is the worse trade.

              So each photo's flex-basis AND flex-grow are set to its aspect
              ratio. Flexbox then distributes the leftover space in proportion to
              the same ratio, so every item on a row scales by an identical
              factor and the row lands on one common height with no photo
              cropped and the order untouched. Wide shots simply take more of the
              row than tall ones, which is what they should do.

              `--photo-h` is the nominal row height, and it is the only knob
              here: it decides how many photos fall on a row before wrapping (a
              row then fills the width exactly whatever it holds). It has to be
              responsive — a single value that puts three portraits on a 1152px
              row puts one on a 608px tablet row, blown up to full width.
              Roughly: 3 portraits or 2 landscapes per row on desktop, 3 or 2 on
              tablet, and one photo per row on a phone.

              26rem is the obvious desktop value and is wrong: two landscapes
              then need 1121px of a 1120px row and miss it by a pixel, dumping
              the first photo onto a row of its own at full width. It looks
              deliberate and isn't. 25rem clears it with room to spare.

              The trailing spacer absorbs the last row's slack. Without it a
              final row of one or two photos grows to fill the full width and
              towers over everything above it. */}
          <ul className="flex flex-wrap gap-3 [--photo-h:18rem] lg:[--photo-h:25rem]">
            {job.images.map((image, index) => {
              const ratio = image.width / image.height;

              return (
                <li
                  key={image.src}
                  // Below sm the rows are abandoned: at 390px a justified row of
                  // two portrait shots is a pair of stamps, so one photo takes
                  // the full width instead.
                  //
                  // The basis is a class computing against custom properties
                  // rather than an inline flex-basis: an inline flex-basis beats
                  // any class, so `basis-full` would be silently dead code and
                  // neither the mobile case nor the responsive row height could
                  // ever fire.
                  className="relative basis-full sm:basis-[calc(var(--photo-r)*var(--photo-h))]"
                  style={
                    {
                      flexGrow: ratio,
                      // Unitless, so the calc above can scale the row height by
                      // it. Stringified because a bare number in a custom
                      // property is not something to leave to React's px rules.
                      "--photo-r": String(ratio),
                    } as CSSProperties
                  }
                >
                  {/* Holds the aspect open so `fill` has a box to fill. The
                      percentage resolves against the item's own width, so it
                      keeps tracking as flex grows it. */}
                  <div style={{ paddingBottom: `${100 / ratio}%` }} />
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    // The first row is what the visitor came for; the rest waits.
                    loading={index < 3 ? "eager" : "lazy"}
                    priority={index === 0}
                    sizes="(min-width: 640px) 40vw, 100vw"
                    className="border-limestone-200 bg-limestone-100 rounded-lg border object-cover"
                  />
                </li>
              );
            })}
            <li aria-hidden className="grow-[9999] basis-0" />
          </ul>
        </div>
      </section>

      <CtaBand
        title="Need something like this doing?"
        intro="Big or small, give us a ring and we'll come and have an honest look at it."
      />
    </>
  );
}
