import type { Testimonial } from "@/components/ui/Card";

/**
 * ############################################################################
 * # PRE-LAUNCH BLOCKER — THESE ARE NOT REAL REVIEWS.                         #
 * ############################################################################
 *
 * The client has confirmed the three testimonials below (Dave T./Colne, Sarah
 * M./Trawden, John P./Foulridge) are PLACEHOLDER. They are invented. They are
 * on the live site today; that does not make them true.
 *
 * They live here, rather than being deleted, for one reason: the Trust section
 * has to be designed and reviewed against realistic content, and the rebuild
 * plan (§0) asks for the swap to real reviews to be a one-file edit. This is
 * that one file.
 *
 * Publishing invented reviews is not a style problem. Fake consumer reviews are
 * banned outright in the UK under the Digital Markets, Competition and
 * Consumers Act 2024, in force since April 2025, and liability sits with the
 * trader, not the agency. So:
 *
 *   - `reviewsArePlaceholder` below drives a visible on-page notice. It is not
 *     a dev-only warning, on purpose: a flag that hides itself in production is
 *     a flag that ships. Removing the notice requires setting this to false,
 *     which you may only do once every review here is real and attributable.
 *   - Prompt 7 must NOT emit Review or AggregateRating JSON-LD while this flag
 *     is true. Fake structured data is what turns a copy problem into a Google
 *     manual action and a CMA matter.
 *
 * To resolve: source real reviews from the Google Business Profile or Facebook,
 * replace the array wholesale, set the flag false, and tick the TODO in
 * PROJECT-REBUILD-trustedroofrepairs.md.
 */
export const reviewsArePlaceholder = true;

/**
 * Kept verbatim from the live site so the swap is a like-for-like replacement
 * and nobody has to guess what shape real reviews should take. Do not extend
 * this list — adding a fourth invented review is the same act as writing the
 * first three.
 */
export const reviews: Testimonial[] = [
  {
    quote:
      "Texted them a photo of a slipped tile on WhatsApp. They gave me a price instantly, turned up the next morning, and sorted it. Brilliant service for small jobs.",
    author: "Dave T.",
    location: "Colne",
    rating: 5,
  },
  {
    quote:
      "Other roofers wouldn't even return my calls because I only needed my gutters clearing and a joint re-sealing. These guys were friendly, tidy, and very reasonably priced.",
    author: "Sarah M.",
    location: "Trawden",
    rating: 5,
  },
  {
    quote:
      "Honest and straightforward. Checked a leak in my garage roof, explained exactly what was wrong without any confusing jargon, and fixed it the same day. Highly recommended.",
    author: "John P.",
    location: "Foulridge",
    rating: 5,
  },
];
