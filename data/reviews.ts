import type { Testimonial } from "@/components/ui/Card";

/**
 * Real, attributable customer reviews.
 *
 * These replaced the three invented placeholder testimonials that were inherited
 * from the live site (Dave T./Colne, Sarah M./Trawden, John P./Foulridge — see
 * git history and CLAUDE.md). The client has confirmed the eight below are the
 * COMPLETE set of genuine reviews — not a hand-picked five-star selection with
 * the bad ones dropped; these are simply all the reviews that exist, and all of
 * them happen to be five-star.
 *
 * Because they are real, `reviewsArePlaceholder` is now false. That single flag
 * drives three things at once, so they cannot drift apart:
 *   1. it removes the "not real customer reviews" notice from every surface that
 *      shows reviews (homepage Trust band, /reviews, area pages);
 *   2. it unlocks the `review` + `aggregateRating` JSON-LD in lib/seo.ts;
 *   3. it is the on/off switch a future editor would flip back if these were
 *      ever pulled, which drops both (1) and (2) together.
 *
 * DATE PRECISION. Two of the reviews reached us only as a relative age ("38
 * weeks ago", "33 weeks ago") rather than a calendar date, so we do not know
 * their exact day. Those are stored to MONTH precision (`"2025-10"`) — the
 * precision we actually have — while the six dated reviews are stored to the day
 * (`"2025-02-28"`). That is deliberate: writing a made-up day onto an
 * approximate review would be exactly the kind of false precision this project
 * keeps out. The string's length is the source of truth for how precise it is —
 * the card renders month + year for all of them, and the JSON-LD publishes each
 * `datePublished` verbatim, so a month-precision review correctly advertises a
 * month-precision date.
 */
export const reviewsArePlaceholder = false;

/**
 * The reviews, newest first.
 *
 * `date` is ISO 8601: `YYYY-MM-DD` where the exact day is known, `YYYY-MM` where
 * only an approximate month is (see the note above). No per-review location:
 * none of the sources carried the reviewer's town, and inventing one to fill the
 * old `location` field would be the same class of fabrication the placeholders
 * were. One review names Prestwich in its body — that is the customer's own
 * words about their site, left in the quote, not asserted as a location tag.
 */
export const reviews: Testimonial[] = [
  {
    // "33 weeks ago" at time of collection — approximate, month precision.
    quote:
      "Very good service, came out quickly next day to replace my gutter. Very reasonable price, job was done quickly. Kind and friendly guy I would recommend to anyone needing his service.",
    author: "Abdul Qadeer",
    date: "2025-11",
    rating: 5,
  },
  {
    // "38 weeks ago" at time of collection — approximate, month precision.
    quote:
      "Let down by everybody else but Richard came to the rescue! Helped resolve someone else's shoddy work. Great job, friendly, knowledgeable, reliable and stayed until dark to ensure no rain got in mid job. Can't rate highly enough.",
    author: "Paul Edwards",
    date: "2025-10",
    rating: 5,
  },
  {
    quote:
      "They did a cracking job at my elderly mothers. Made sure we were happy with the work before they left and we paid. Which we were very happy with.",
    author: "Darrell Holden",
    date: "2025-02-28",
    rating: 5,
  },
  {
    quote:
      "Great lads, speedy response. Had tile blown off in high winds and they came ASAP to maintain weather protection.",
    author: "Andrew Gillon",
    date: "2025-01-25",
    rating: 5,
  },
  {
    quote:
      "Came promptly when I made the enquiry. The following day which was a Sunday. Sent lots of photos of before and after. Nice gentleman to deal with. Very impressed with his work. He and his team have done a very good job. I would recommend him to friends and colleagues.",
    author: "Deborah Truman",
    date: "2024-06-01",
    rating: 5,
  },
  {
    quote:
      "Trusted Roof Repairs have done a lot of jobs for my roof and my daughter's roof. Dry ridge tiling, cleaning tiles, protective treatment for tiles, guttering and call outs for storm damage. I have always been very happy with the work, pricing and the staff. Highly recommended and value for money.",
    author: "Anthony Dennison",
    date: "2024-02-26",
    rating: 5,
  },
  {
    quote:
      "I run a large residential service in Prestwich and relied on Richard and team for many years regarding ongoing roof and guttering issues. Very professional, reasonably priced and always gives an honest opinion. Would highly recommend.",
    author: "Sean Gartland",
    date: "2024-02-23",
    rating: 5,
  },
  {
    quote:
      "Good solid sound advice given in respect to a water ingress problem. Dealt with the issue in an expedient cost affective manner. I would not hesitate in recommending Richard Miller.",
    author: "Nick Richardson",
    date: "2024-02-23",
    rating: 5,
  },
];
