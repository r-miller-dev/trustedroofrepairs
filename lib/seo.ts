import type { Metadata } from "next";
import { absoluteUrl, contact, siteUrl } from "@/lib/design-tokens";
import { heroPhoto } from "@/data/photos";
import { parishes } from "@/data/parishes";
import { reviews, reviewsArePlaceholder } from "@/data/reviews";

/**
 * The SEO spine. One place that decides how a page's title, canonical, Open
 * Graph and Twitter tags are shaped, and the one definition of the business as
 * structured data. Every page routes its metadata through `buildMetadata`, and
 * the root layout renders `businessJsonLd` once for the whole site.
 *
 * Why a helper rather than per-page objects: before this existed, each page
 * hand-rolled its own `openGraph` block, some pages set a canonical and some
 * didn't, the OG `url` was sometimes relative and sometimes absolute, no page
 * set `twitter` at all, and there was no default share image anywhere. That is
 * exactly the kind of drift a template is for. Authored copy (the title and
 * description strings) still lives on each page — this only owns the plumbing
 * around it.
 */

const siteName = "Trusted Roof Repairs";
const titleSuffix = `${siteName}`;

/**
 * The default social share image.
 *
 * A real jobsite photo, not a studio composite and not a branded card carrying
 * claims. `heroPhoto` is one of the genuine, client-owned photos catalogued in
 * data/photos.ts (sound finished roofwork), which is the honest thing to put in
 * front of someone on Facebook or in a link preview — and it sidesteps the
 * whole class of problem CLAUDE.md is about, where the live site's hero bakes
 * unverifiable trust claims into the pixels. A branded 1200×630 card could be
 * added later; a real photo of real work is a defensible default in the
 * meantime. Dimensions are the real file's (verified 1024×768).
 */
export const defaultShareImage = {
  url: heroPhoto.src,
  width: 1024,
  height: 768,
  alt: heroPhoto.alt,
} as const;

type ShareImage = {
  url: string;
  width?: number;
  height?: number;
  alt?: string;
};

export type PageMetadataInput = {
  /** Page title. Runs through the "%s | Trusted Roof Repairs" template from the
   *  root layout unless `absoluteTitle` is set. */
  title: string;
  description: string;
  /** Site-relative path, e.g. "/about". Drives og:url, and the canonical too
   *  unless `canonicalPath` overrides it; metadataBase (set in the root layout)
   *  resolves it to an absolute URL. */
  path: string;
  /**
   * Override the canonical URL so it points somewhere OTHER than this page.
   *
   * Almost every page is self-canonical (canonical === path) and should leave
   * this unset. The exception is a page we deliberately keep reachable and
   * functional but do NOT want indexed in its own right — the Tier 3–4
   * town-service pages, which are noindexed and point their canonical at the
   * richer /areas/{town} page that should represent the town in search. og:url
   * stays `path` (this page's real URL); only the canonical moves.
   */
  canonicalPath?: string;
  /** Full Open Graph / Twitter title. A social title often reads differently
   *  from the `<title>` (it isn't competing in a SERP), so it is overridable.
   *  Defaults to `${title} | Trusted Roof Repairs`. */
  ogTitle?: string;
  /** Open Graph / Twitter description. Defaults to `description`. */
  ogDescription?: string;
  /** Override the default share image — e.g. a page with its own hero photo. */
  images?: ShareImage[];
  /** Emit `<title>` without the parent template. For the homepage, whose title
   *  is already a full brand title. */
  absoluteTitle?: boolean;
  /** Passed straight through — e.g. `{ index: false }` for /thank-you. */
  robots?: Metadata["robots"];
};

/**
 * Builds a complete, consistent `Metadata` object for a page.
 *
 * The static Open Graph fields (`type`, `siteName`, `locale`) and the Twitter
 * `card` are set here on every page rather than only in the root layout,
 * because Next does not deep-merge `openGraph`: a page that sets its own
 * `openGraph` replaces the parent's wholesale, so anything the layout put there
 * would be dropped. Setting them per page keeps every page's card complete.
 */
export function buildMetadata({
  title,
  description,
  path,
  canonicalPath,
  ogTitle,
  ogDescription,
  images,
  absoluteTitle = false,
  robots,
}: PageMetadataInput): Metadata {
  const socialTitle = ogTitle ?? `${title} | ${titleSuffix}`;
  const socialDescription = ogDescription ?? description;
  const shareImages = images ?? [defaultShareImage];

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: canonicalPath ?? path },
    openGraph: {
      type: "website",
      siteName,
      locale: "en_GB",
      title: socialTitle,
      description: socialDescription,
      url: path,
      images: shareImages,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: shareImages.map((image) => image.url),
    },
    ...(robots ? { robots } : {}),
  };
}

/** Stable @id for the business node, so any page that wants to reference it
 *  (rather than redeclare it) can point at the same entity. */
export const businessId = `${siteUrl}/#business`;

/**
 * `review` + `aggregateRating` for the business node.
 *
 * Built from the real, attributable reviews in data/reviews.ts, and gated on the
 * SAME `reviewsArePlaceholder` flag as the visible cards: while that flag is true
 * this is an empty object that adds nothing to the schema, because fabricated
 * structured data is what turns a copy problem into a Google manual action and a
 * DMCC/CMA matter (CLAUDE.md). It went live only once the flag went false, i.e.
 * once every review here is genuine. `reviewCount` and `ratingValue` are derived
 * from the array, not hardcoded, so they cannot drift from what the page shows.
 *
 * WHY THE STARS STILL WON'T APPEAR IN SEARCH — and why this markup is correct
 * anyway. Since a September 2019 policy change (still in force), Google does not
 * render star rich-result snippets for "self-serving" reviews: reviews about a
 * business that are hosted on that business's own site. So this AggregateRating,
 * however genuine and correct, will NOT put gold stars under our result. Do not
 * spend an afternoon later "debugging" why they don't show — structurally, they
 * were never going to from on-site markup, regardless of correctness. What DOES
 * produce visible stars is the Google Business Profile itself, which is a
 * separate, not-yet-finalised piece (the old listing is mid-update). We include
 * this markup regardless because it is true, the review text is visibly present
 * on the page (which is what Google's own guidelines actually require), and it
 * describes the entity accurately for any consumer — search, assistants, LLMs —
 * that reads structured data without applying Google's snippet-eligibility rule.
 */
const ratingMarkup =
  reviewsArePlaceholder || reviews.length === 0
    ? {}
    : {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: (
            reviews.reduce((sum, review) => sum + review.rating, 0) /
            reviews.length
          ).toFixed(1),
          reviewCount: reviews.length,
          bestRating: 5,
          worstRating: 1,
        },
        review: reviews.map((review) => ({
          "@type": "Review",
          author: { "@type": "Person", name: review.author },
          datePublished: review.date,
          reviewBody: review.quote,
          reviewRating: {
            "@type": "Rating",
            ratingValue: review.rating,
            bestRating: 5,
            worstRating: 1,
          },
        })),
      };

/**
 * The one definition of the business as structured data — a
 * schema.org RoofingContractor (a LocalBusiness subtype). Rendered once, in the
 * root layout, so it appears on every page.
 *
 * `review` and `aggregateRating` are folded in via `ratingMarkup` above (real
 * reviews, gated on the placeholder flag; read that block for why the stars
 * still won't show in Google). Nothing here asserts a founding date, years in
 * business, insurance or accreditation — none of that is established as fact in
 * this repo. Every other field below is name, contact, location or hours, all
 * true and verifiable.
 *
 * `logo` is the real brand mark from Prompt 2, not a jobsite photo — the live
 * site put a photo here, which is wrong (Google treats `logo` as the
 * organisation's mark). `image` is a genuine jobsite photo, which is the field
 * that photo belongs in.
 *
 * `areaServed` lists the towns from data/parishes.ts whose `copyTone` is
 * `"local"` — the routine local patch, Tiers 1 through 3 — rather than the full
 * four-tier list, so the claim reads as coverage and not a scrape of every place
 * ever driven through. Driving it off `copyTone` rather than a hardcoded tier
 * cutoff keeps this list in step with the same local/extended-reach split the
 * area and town pages use: the Tier 4 `extendedReach` towns are the only ones
 * excluded, and adding a town to Tier 3 (or moving one to Tier 4) updates the
 * schema without a second edit here.
 */
export const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  "@id": businessId,
  name: siteName,
  url: siteUrl,
  logo: absoluteUrl("/brand/logo-mark-512.png"),
  image: absoluteUrl(heroPhoto.src),
  telephone: contact.phoneHref.replace("tel:", ""),
  email: contact.email,
  priceRange: "££",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Colne",
    addressRegion: "Lancashire",
    postalCode: "BB8",
    addressCountry: "GB",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 53.8566,
    longitude: -2.1742,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "13:00",
    },
  ],
  areaServed: parishes
    .filter((parish) => parish.copyTone === "local")
    .map((parish) => ({
      "@type": "City",
      name: parish.name,
    })),
  ...ratingMarkup,
};

/** Serialises a JSON-LD object for a `<script>` tag, escaping `<` so the block
 *  can't break out of the script element. Mirrors the pattern the page-level
 *  JSON-LD already uses. */
export const jsonLdScript = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c");
