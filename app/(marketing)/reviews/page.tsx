import { absoluteUrl } from "@/lib/design-tokens";
import { buildMetadata } from "@/lib/seo";
import { reviews, reviewsArePlaceholder } from "@/data/reviews";
import { PlaceholderReviewsNotice } from "@/components/reviews/PlaceholderReviewsNotice";
import { TestimonialCard } from "@/components/ui/Card";
import { CtaBand } from "@/components/site/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";

/**
 * /reviews — the reviews page, built as an honest extension of the homepage
 * Trust band, NOT as a fuller experience that implies more content exists.
 *
 * It reads the SAME `reviews` array and `reviewsArePlaceholder` flag the
 * homepage does. Those reviews are now genuine, so the shared
 * PlaceholderReviewsNotice no longer renders here (it stays gated on the flag,
 * so if the reviews were ever pulled the warning would reappear on this page and
 * the homepage together). There is one copy of the content and one flag, so the
 * two surfaces cannot fall out of step.
 *
 * The `Review` + `AggregateRating` JSON-LD lives on the site-wide business node
 * (lib/seo.ts), which the root layout renders on every page including this one,
 * so it is not duplicated here — this page carries breadcrumbs only.
 */
export const metadata = buildMetadata({
  title: "Reviews",
  description:
    "Reviews and feedback for Trusted Roof Repairs, Colne's specialist for small roof jobs — leaks, gutters, slipped tiles and chimneys. Call or WhatsApp a photo for a free quote.",
  path: "/reviews",
  ogDescription:
    "Feedback on the small roof jobs we do around Colne. Free, no-obligation quotes.",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: absoluteUrl("/"),
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Reviews",
      item: absoluteUrl("/reviews"),
    },
  ],
};

export default function ReviewsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="pt-band pb-band-sm bg-limestone-50">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-3xl">
            <span className="text-ink-500 tracking-label mb-5 inline-block text-sm font-semibold uppercase">
              Reviews
            </span>
            <h1 className="text-display-md">
              What people say about our work
            </h1>
            <div className="rule-pitch mt-4 h-1 w-16 rounded-full" />
            <p className="text-ink-700 mt-6 text-lg">
              Genuine, attributable feedback from customers we&apos;ve helped —
              on the small jobs bigger firms turn down as well as the larger
              ones. Every review below is a real one; if you&apos;ve worked with
              us, we&apos;d be grateful for yours.
            </p>
          </div>
        </div>
      </section>

      <section className="py-band bg-white" aria-labelledby="reviews-heading">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            id="reviews-heading"
            title="From locals we've helped"
            intro="The kind of feedback we get on the small jobs bigger firms turn down."
            align="center"
          />

          {reviewsArePlaceholder && <PlaceholderReviewsNotice />}

          <ul className="grid gap-6 md:grid-cols-3">
            {reviews.map((review) => (
              <li key={review.author}>
                <TestimonialCard testimonial={review} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Worked with us? We'd love a review."
        intro="Genuine reviews help other local homeowners find someone who'll take on the small jobs. Mention it next time you ring, or drop us a line — and if you've a job that needs doing, we'll come and take an honest look."
      />
    </>
  );
}
