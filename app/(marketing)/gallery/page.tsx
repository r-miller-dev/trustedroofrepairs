import { buildMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import { galleryJobs } from "@/data/gallery";
import { CtaBand } from "@/components/site/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRightIcon } from "@/components/ui/icons";

/**
 * Gallery hub.
 *
 * FRAMING — this is a portfolio, not a services list.
 *
 * Every job in data/gallery.ts is shown, including the ones whose folder name
 * never resolved to a service the site sells. That is deliberate and is the
 * brief for this page: the photos are evidence of the standard of work, not a
 * claim about what is on the menu. A conservatory roof in Blackburn proves the
 * work is tidy just as well as a Colne chimney does, and filtering it out would
 * throw away real proof to satisfy a taxonomy no visitor can see.
 *
 * The precision lives in the cross-links instead, not here: Prompts 4 and 5 pull
 * jobs onto a service or town page only where `matchedService`/`matchedTown` say
 * so, which is what stops a conservatory photo turning up on the gutter-cleaning
 * page. The hub stays inclusive; the targeted links stay narrow.
 *
 * Band rhythm, continuing app/page.tsx's: header limestone-50 (body ground),
 * grid white, then the shared brand-600 close.
 */
export const metadata = buildMetadata({
  title: "Our Work | Roofing Job Photos from Colne & Pendle",
  description:
    "Photos from real roofing jobs we've completed around Colne, Pendle and further afield — chimneys, gutters, tiles and flat roofs. Every picture is our own work.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <>
      <section className="pt-band pb-band-sm bg-limestone-50">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            title="Our Work"
            intro={
              <>
                Every photo here is a job we&apos;ve actually done — taken on
                the job, not bought from a stock library. Some are small local
                repairs, some are bigger jobs further afield. They&apos;re here
                so you can see the standard of work before you ring us.
              </>
            }
          />
        </div>
      </section>

      <section
        className="pb-band bg-white pt-12"
        aria-labelledby="jobs-heading"
      >
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="jobs-heading" className="sr-only">
            Recent jobs
          </h2>

          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryJobs.map((job) => {
              // images[0] is the cover — the same file as `coverImage`, but it
              // carries the dimensions and alt text the tile needs.
              const cover = job.images[0];

              return (
                <li key={job.slug}>
                  <Link
                    href={`/gallery/${job.slug}`}
                    // h-full: the card's border is on this link rather than the
                    // li, so without it a job whose title wraps to two lines —
                    // "Commercial Gutter Re Lining Keighley" does — renders a
                    // taller card than the rest of its row.
                    className="group border-limestone-200 ease-out-soft block h-full overflow-hidden rounded-xl border bg-white shadow-sm transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-offset-[-2px]"
                  >
                    {/* Fixed 4:5 frame. The covers are a mix of orientations —
                        11 of 14 portrait, being phone shots — and a grid of
                        tiles at their natural heights reads as a mistake rather
                        than a choice. 4:5 leans to the majority, so most covers
                        lose only a sliver; landscape ones centre-crop. */}
                    <div className="bg-limestone-100 relative aspect-[4/5] overflow-hidden">
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="ease-out-soft object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-5">
                      <h3 className="text-ink-900 font-display text-lg font-extrabold">
                        {job.title}
                      </h3>
                      <p className="text-ink-500 mt-1 text-sm">
                        {job.images.length}{" "}
                        {job.images.length === 1 ? "photo" : "photos"}
                      </p>
                      <span className="text-brand-700 group-hover:text-brand-800 mt-3 inline-flex items-center gap-2 text-sm font-semibold">
                        See the job
                        <ArrowRightIcon className="ease-out-soft h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Like what you see?"
        intro="If your roof needs something similar — or something a lot smaller — give us a ring and we'll tell you honestly what it needs."
      />
    </>
  );
}
