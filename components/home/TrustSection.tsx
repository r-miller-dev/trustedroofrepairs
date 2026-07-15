import Image from "next/image";
import { reviews, reviewsArePlaceholder } from "@/data/reviews";
import { workPhotos } from "@/data/photos";
import { TestimonialCard } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * Trust band — reviews summary plus a grid of real jobsite photos.
 *
 * The reviews here are invented (see data/reviews.ts) and the notice below says
 * so, on the page, in production. That is the point: a warning that only shows
 * in development is a warning that ships. It disappears when
 * `reviewsArePlaceholder` goes false, which is the same edit as putting real
 * reviews in, so the two cannot drift apart.
 *
 * The photos underneath are the honest half of this section. They are the one
 * trust signal on the page that is actually evidence, which is exactly why the
 * band does not lean on the testimonials alone.
 */
export function TrustSection() {
  return (
    <section className="py-band" aria-labelledby="trust-heading">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          id="trust-heading"
          title="Trusted by Your Neighbours in Colne"
          intro="Don't just take our word for it. Here is what locals say about our small repairs."
          align="center"
        />

        {reviewsArePlaceholder && (
          <div
            role="note"
            className="border-warning-600/30 bg-clay-50 mx-auto mb-8 max-w-3xl rounded-lg border-l-4 p-4"
          >
            <p className="text-clay-600 text-sm font-semibold">
              Placeholder content — not real customer reviews
            </p>
            <p className="text-ink-700 mt-1 text-sm">
              The three testimonials below are invented and are here only so
              this section can be designed against realistic content. They must
              be replaced with genuine, attributable reviews from the Google
              Business Profile before launch. Publishing them as-is would breach
              the DMCC Act 2024.
            </p>
          </div>
        )}

        <ul className="grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.author}>
              <TestimonialCard testimonial={review} />
            </li>
          ))}
        </ul>

        <div className="mt-14">
          <h3 className="text-ink-900 mb-2 text-xl">The kind of jobs we do</h3>
          <p className="text-ink-500 mb-6 max-w-2xl">
            Slipped tiles, blocked gutters, small leaks and chimney flashing.
            Real jobs, not showroom shots.
          </p>

          {/* Asymmetric on lg: the first photo takes a 2x2 block and the rest
              fill in around it. A flat strip of five equal thumbnails reads as
              stock; an uneven grid reads as a real set of photos someone took. */}
          <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:grid-rows-2">
            {workPhotos.map((photo, i) => (
              <li
                key={photo.src}
                className={
                  i === 0 ? "col-span-2 row-span-2 lg:col-span-2" : undefined
                }
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={800}
                  height={600}
                  loading="lazy"
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className={`border-limestone-200 h-full w-full rounded-lg border object-cover ${
                    i === 0 ? "aspect-square lg:aspect-auto" : "aspect-[4/3]"
                  }`}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
