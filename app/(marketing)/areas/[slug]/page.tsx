import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { absoluteUrl, contact } from "@/lib/design-tokens";
import { buildMetadata } from "@/lib/seo";
import { galleryJobs } from "@/data/gallery";
import { parishes, parishBySlug, homeTown, type Parish } from "@/data/parishes";
import { workPhotos } from "@/data/photos";
import { reviews, reviewsArePlaceholder } from "@/data/reviews";
import { listedServices } from "@/data/services";
import { CtaBand } from "@/components/site/CtaBand";
import { TestimonialCard } from "@/components/ui/Card";
import {
  ArrowRightIcon,
  CherryPickerIcon,
  MapPinIcon,
} from "@/components/ui/icons";

/**
 * One town's page.
 *
 * THE POINT OF THIS PAGE is to be true of the town it names. Thirty-one pages
 * off one template is doorway-page shape, and the only thing separating it from
 * one is whether the specifics are real: the landmarks are researched per town
 * (data/parishes.ts), the distance is a real road distance, the district is the
 * post-2023 one, and the project photo is this business's own work in this town
 * where such a photo exists.
 *
 * Two rules that are not stylistic:
 *
 *  1. TIER 4 DOES NOT GET THE TIER 1–3 COPY. See `introParagraphs`. Blackpool
 *     and Preston are 45 and 28 miles away and the evidence there is one project
 *     each, in trades this site does not sell. "Your local Blackpool roofer" is
 *     a false statement about the business, so `copyTone` splits the copy and
 *     data/parishes.ts derives it from the tier so it cannot be forgotten.
 *
 *  2. NO Review OR AggregateRating JSON-LD. The testimonials are confirmed
 *     placeholder (see CLAUDE.md and data/reviews.ts) and marking them up is
 *     what turns a copy problem into a Google manual action and a CMA matter.
 *     The on-page notice below is deliberately not dev-only, for the same reason
 *     it isn't in TrustSection.
 */

/** Only these 31 slugs exist; anything else is a 404 rather than a render. */
export const dynamicParams = false;

export function generateStaticParams() {
  return parishes.map((parish) => ({ slug: parish.slug }));
}

/**
 * This town's own job photos, if the client has any. `matchedTown` is a foreign
 * key onto data/parishes.ts's slugs — which is exactly why the Trawden entry
 * keeps the slug "trawden" rather than taking its parish name.
 */
const jobsIn = (slug: string) =>
  galleryJobs.filter((job) => job.matchedTown === slug);

/**
 * A genuine jobsite photo for towns with no job of their own, picked by slug so
 * a given town always gets the same one and neighbouring pages don't all show
 * the same picture.
 *
 * These are real photos from data/photos.ts, and the caption never says they
 * were taken in this town — because they weren't, and that is the whole reason
 * `jobsIn` is preferred over this.
 */
function fallbackPhoto(slug: string) {
  const hash = [...slug].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return workPhotos[hash % workPhotos.length];
}

/** "Alkincoats Park", "Alkincoats Park or Colne Market", "A, B or C". */
function joinLandmarks(landmarks: string[]): string {
  if (landmarks.length <= 1) return landmarks[0] ?? "";
  return `${landmarks.slice(0, -1).join(", ")} or ${landmarks.at(-1)}`;
}

/**
 * Where the town sits, in words a homeowner would use rather than a council
 * would. Three cases, because they are genuinely three different things to say:
 * our own district; a Lancashire district that isn't ours; and over the county
 * border, which is the interesting one — this business crosses it on purpose and
 * saying so out loud is a better local signal than pretending Haworth is in
 * Lancashire.
 */
function districtSentence(parish: Parish): string {
  if (parish.county !== "Lancashire") {
    return `${parish.name} is over the county line in ${parish.county}, in the ${parish.district} area — a border that has never made much odds to a leaking roof.`;
  }
  if (parish.district === "Pendle") {
    return `It's in Pendle, the same borough we're in, and it's very much our own patch.`;
  }
  return `It's in ${parish.district}, just along from our usual patch in Pendle.`;
}

/**
 * The intro. Two shapes, and they are not variations on each other.
 *
 * `local` leads with the client's own words where they exist (six towns have
 * them, carried over verbatim from the live site — real copy beats generated
 * copy every time) and follows with the things this file can actually back:
 * distance, district, landmarks.
 *
 * `extendedReach` is written from scratch, not templated from the above with a
 * bigger number in it. It has to do something the local copy never does: turn
 * work away. The client's stated focus is small local jobs, so the page says
 * that plainly and points small-job traffic somewhere better. That last sentence
 * is the honest part and should survive any rewrite.
 *
 * NOTE that `extendedReach` names no landmarks, and that is the adjustment, not
 * an omission. Landmark-dropping is a local-knowledge signal, and these are the
 * two towns where we have no local knowledge to signal — the first draft of this
 * produced "a bigger job on in Blackpool, anywhere from Blackpool Tower,
 * Blackpool Pleasure Beach or The Promenade", which reads like touting for work
 * at the Pleasure Beach and is exactly the fake-local noise Tier 4 exists to
 * avoid. The landmarks stay in the data; the map section is where they'd earn
 * their place on these two pages.
 */
function introParagraphs(parish: Parish): string[] {
  if (parish.copyTone === "extendedReach") {
    return [
      `We've completed roofing projects in ${parish.name}. It's about ${parish.distanceFromBaseMiles} miles from our base in ${homeTown}, so it isn't somewhere we come out to for a blocked gutter — but for larger or planned work, we've done it and we're glad to talk it through.`,
      `If you've got a bigger job on in ${parish.name}, give us a ring and we'll tell you honestly whether we're the right people for it. If it's a small day-to-day repair, you'll be better off with someone on your own doorstep — and we'll say so rather than waste your time.`,
    ];
  }

  const landmarks = joinLandmarks(parish.nearbyLandmarks);

  const lead =
    parish.clientIntro ??
    `Slipped tiles, blocked gutters, small leaks and chimney repairs across ${parish.name} — the kind of small jobs the bigger firms can't be bothered with.`;

  const place =
    parish.distanceFromBaseMiles === 0
      ? `${parish.name} is our home town — we're based here. If you're anywhere near ${landmarks}, we're minutes away, and there's no minimum job: one slipped tile is a perfectly good reason to ring.`
      : `We're based in ${homeTown}, about ${parish.distanceFromBaseMiles} miles away, so ${parish.name} is a short run for us. If you're anywhere near ${landmarks}, it's the same quick callout, and there's no minimum job size. ${districtSentence(parish)}`;

  return [lead, place];
}

export async function generateMetadata({
  params,
}: PageProps<"/areas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const parish = parishBySlug(slug);
  if (!parish) return {};

  /**
   * The county comes from the data, never hardcoded. The rebuild plan's example
   * title was "Roof Repairs in {name}, Lancashire" — which is false for the
   * eleven Yorkshire towns in the list, on the one page whose job is to prove we
   * know the area.
   *
   * Tier 4 gets "Roofing Projects in", not "Roof Repairs in". It still carries
   * the town and the trade, so it can still rank, but it does not open with the
   * routine-service phrasing that the body copy then spends two paragraphs
   * walking back.
   */
  const title =
    parish.copyTone === "extendedReach"
      ? `Roofing Projects in ${parish.name}, ${parish.county}`
      : `Roof Repairs in ${parish.name}, ${parish.county}`;

  // "about 0 miles from our Colne base" is what the unguarded version said on
  // the home town's own page.
  const distance =
    parish.distanceFromBaseMiles === 0
      ? `We're based right here in ${parish.name}.`
      : `About ${parish.distanceFromBaseMiles} miles from our ${homeTown} base.`;

  const description =
    parish.copyTone === "extendedReach"
      ? `We've completed roofing projects in ${parish.name}, ${parish.county}. ${distance} Get in touch to discuss larger jobs.`
      : `Your local roofer in ${parish.name}, ${parish.county}. Small roof repairs, gutter clearing, leaks and chimney work. ${distance} No job too small.`;

  return buildMetadata({
    title,
    description,
    path: `/areas/${parish.slug}`,
  });
}

export default async function AreaPage({ params }: PageProps<"/areas/[slug]">) {
  const { slug } = await params;
  const parish = parishBySlug(slug);
  if (!parish) notFound();

  const [lead, place] = introParagraphs(parish);

  /**
   * The sub-heading under the H1. Parish only where it adds something —
   * "Trawden (Trawden Forest)" tells a local something, "Colne, Pendle" doesn't
   * need "Colne" twice — and district dropped where it just repeats the name,
   * which is Blackpool and Preston, whose district IS the town. The unguarded
   * version printed "Blackpool, Blackpool, Lancashire".
   */
  const placeParts = [
    parish.parish && parish.parish !== parish.name ? parish.parish : null,
    parish.district !== parish.name ? parish.district : null,
    parish.county,
  ].filter(Boolean);
  const placeLine = placeParts.join(", ");

  const job = jobsIn(parish.slug)[0];
  const photo = job
    ? { src: job.coverImage, alt: job.images[0].alt }
    : fallbackPhoto(parish.slug);

  /**
   * Two reviews for the band on this town page.
   *
   * These are the general, real reviews from data/reviews.ts — not town-scoped.
   * An earlier version filtered by a per-review `location` in the hope of showing
   * a town's own residents' words, but the genuine reviews don't carry a
   * reviewer town (see that file), and inventing one to force a match would be
   * fabrication. So every town shows the same real set, honestly framed as "our
   * customers" rather than "people in <town>".
   */
  const shownReviews = reviews.slice(0, 2);

  /**
   * RoofingContractor (a LocalBusiness subtype) + the Service it provides here.
   *
   * `areaServed` is the whole point of the page in structured-data terms: one
   * business, based in Colne, serving this named place.
   *
   * What is deliberately absent here: `geo` and a street address (nothing in
   * `reference/` records them and §0 says do not invent), `priceRange` and
   * `openingHours` (same). A thinner graph that is true beats a complete one
   * that isn't. `aggregateRating` and `review` are also absent from THIS node on
   * purpose — not because the reviews are placeholder (they are now real), but
   * because they live on the canonical business node in lib/seo.ts, which the
   * root layout renders on every page including this one. Repeating them here
   * would be a second, partial definition of the same `@id`.
   *
   * The `@id` is that same site-wide business node (lib/seo.ts); every town page
   * points at the one entity rather than declaring 31 separate businesses, which
   * is what `areaServed` is for.
   */
  const businessId = absoluteUrl("/#business");
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RoofingContractor",
        "@id": businessId,
        name: "Trusted Roof Repairs",
        url: absoluteUrl("/"),
        telephone: contact.phoneDisplay,
        address: {
          "@type": "PostalAddress",
          addressLocality: homeTown,
          addressRegion: "Lancashire",
          addressCountry: "GB",
        },
        areaServed: parishes.map((entry) => ({
          "@type": "Place",
          name: entry.name,
        })),
      },
      {
        "@type": "Service",
        name: `Roof repairs in ${parish.name}`,
        serviceType: "Roof repair",
        url: absoluteUrl(`/areas/${parish.slug}`),
        provider: { "@id": businessId },
        areaServed: {
          "@type": "Place",
          name: parish.name,
          address: {
            "@type": "PostalAddress",
            addressLocality: parish.name,
            addressRegion: parish.county,
            addressCountry: "GB",
          },
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `Roofing services in ${parish.name}`,
          itemListElement: listedServices.map((service) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: service.formalName },
          })),
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // See the gallery route for why `<` is escaped: a "</script>" inside any
        // string would close this tag early. Town names and landmarks are hand
        // written in data/parishes.ts and contain none today, which is a fact
        // about the current data rather than a guarantee about it.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="pt-band-sm pb-band-sm bg-limestone-50">
        <div className="mx-auto max-w-6xl px-4">
          <nav aria-label="Breadcrumb" className="mb-6">
            <Link
              href="/areas"
              className="text-ink-500 hover:text-brand-800 inline-flex items-center gap-2 text-sm font-semibold transition-colors"
            >
              <ArrowRightIcon className="h-4 w-4 rotate-180" />
              All areas we cover
            </Link>
          </nav>

          <h1 className="text-display-sm">
            {/* Matches the page title's split: Tier 4 does not open by calling
                itself a repairs patch. See generateMetadata. */}
            {parish.copyTone === "extendedReach"
              ? `Roofing Projects in ${parish.name}`
              : `Roof Repairs in ${parish.name}`}
            <span className="text-ink-500 block text-base font-normal">
              {placeLine}
            </span>
          </h1>
          <div className="rule-pitch mt-3 h-1 w-16 rounded-full" />

          <div className="text-ink-700 mt-6 max-w-2xl space-y-4 text-lg">
            <p>{lead}</p>
            <p>{place}</p>
          </div>
        </div>
      </section>

      <section className="bg-white pt-12 pb-12">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-2">
          <div>
            <h2 className="text-ink-900 mb-2 text-xl">
              {parish.copyTone === "extendedReach"
                ? `What we could do in ${parish.name}`
                : `What we do in ${parish.name}`}
            </h2>
            <p className="text-ink-500 mb-6">
              {parish.copyTone === "extendedReach"
                ? `The trades we cover. For a job in ${parish.name}, talk to us about the bigger ones.`
                : `Every one of these, at any size, anywhere in ${parish.name}.`}
            </p>

            <ul className="space-y-3">
              {listedServices.map((service) => (
                <li key={service.id}>
                  <Link
                    // This town's own page for the service, not the generic one:
                    // /gutters/colne, not /gutters. That town+service page exists
                    // for every listed service and every town in `parishes` (see
                    // townServicePage.tsx), so these links always resolve. The
                    // `?? "/services"` fallback is dead for listed services — they
                    // all have an href — but guards the type and any future
                    // hrefless entry rather than emitting `/undefined/{town}`.
                    href={
                      service.href
                        ? `${service.href}/${parish.slug}`
                        : "/services"
                    }
                    className="border-limestone-200 hover:border-brand-300 hover:bg-brand-50 ease-out-soft group flex min-h-14 items-center gap-3 rounded-lg border bg-white px-4 py-3 transition-colors duration-200"
                  >
                    <service.icon className="text-brand-600 h-5 w-5 shrink-0" />
                    <span className="text-ink-900 font-semibold">
                      {service.formalName}
                    </span>
                    <ArrowRightIcon className="text-brand-600 ease-out-soft ml-auto h-4 w-4 shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>

            {/* Cherry picker hire is a SEPARATE offering, not one of the five
                roofing services (data/services.ts keeps it `listed: false`), so
                it sits below the roofing list with its own note rather than
                blended into it — but every town now has a cherry-picker-hire page
                (dynamicParams=false over the same `parishes`), so the link always
                resolves. */}
            <div className="border-limestone-200 mt-6 border-t pt-6">
              <p className="text-ink-500 mb-3 text-sm font-semibold">
                Also from us
              </p>
              <Link
                href={`/cherry-picker-hire/${parish.slug}`}
                className="border-limestone-200 hover:border-brand-300 hover:bg-brand-50 ease-out-soft group flex min-h-14 items-center gap-3 rounded-lg border bg-white px-4 py-3 transition-colors duration-200"
              >
                <CherryPickerIcon className="text-brand-600 h-5 w-5 shrink-0" />
                <span className="text-ink-900 font-semibold">
                  Cherry picker hire in {parish.name}
                </span>
                <ArrowRightIcon className="text-brand-600 ease-out-soft ml-auto h-4 w-4 shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </Link>
            </div>
          </div>

          <div>
            <h2 className="text-ink-900 mb-2 text-xl">
              {job ? `Our work in ${parish.name}` : "The kind of work we do"}
            </h2>
            <p className="text-ink-500 mb-6">
              {job
                ? `Photos from a real job here in ${parish.name}.`
                : /* No town claim. This photo was not taken here and the page
                     will not imply it was — the heading and this line both stay
                     general, which is the price of not having a local photo yet
                     and is cheaper than the alternative. */
                  `A real job of ours — not a stock photo, though not one taken in ${parish.name}.`}
            </p>

            {/* Links through to the job only when there is a job to link to. */}
            {job ? (
              <Link
                href={`/gallery/${job.slug}`}
                className="group ease-out-soft block overflow-hidden rounded-xl transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={800}
                  height={600}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="border-limestone-200 aspect-[4/3] w-full rounded-xl border object-cover"
                />
                <span className="text-brand-700 group-hover:text-brand-800 mt-3 inline-flex items-center gap-2 text-sm font-semibold">
                  See all {job.images.length} photos from this job
                  <ArrowRightIcon className="ease-out-soft h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </Link>
            ) : (
              <Image
                src={photo.src}
                alt={photo.alt}
                width={800}
                height={600}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="border-limestone-200 aspect-[4/3] w-full rounded-xl border object-cover"
              />
            )}
          </div>
        </div>
      </section>

      <section
        className="bg-limestone-50 py-12"
        aria-labelledby="area-map-heading"
      >
        <div className="mx-auto max-w-6xl px-4">
          <h2
            id="area-map-heading"
            className="text-ink-900 mb-2 inline-flex items-center gap-2 text-xl"
          >
            <MapPinIcon className="text-brand-600 h-5 w-5" />
            Where {parish.name} is
          </h2>
          <p className="text-ink-500 mb-6">
            {parish.distanceFromBaseMiles === 0
              ? `We're based right here.`
              : `About ${parish.distanceFromBaseMiles} miles from our base in ${homeTown}.`}
          </p>

          {/* Keyless embed (`output=embed`), because the project has no Google
              Maps API key and the official Embed API refuses to render without
              one — a broken grey box on 31 pages is worse than an undocumented
              URL that works. If Prompt 7 provisions a key, move this to
              /maps/embed/v1/place, which is the supported route.

              `title` is required: without it this is an unlabelled frame in the
              tab order and a screen reader announces nothing. `loading="lazy"`
              keeps a third-party frame off the critical path. */}
          <iframe
            title={`Map of ${parish.name}, ${parish.county}`}
            src={`https://maps.google.com/maps?q=${encodeURIComponent(
              `${parish.name}, ${parish.county}, UK`,
            )}&z=13&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="border-limestone-200 aspect-[16/9] w-full rounded-xl border"
          />
        </div>
      </section>

      <section
        className="bg-white py-12"
        aria-labelledby="area-reviews-heading"
      >
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="area-reviews-heading" className="text-ink-900 mb-6 text-xl">
            What our customers say
          </h2>

          {/* Same notice, same reason, same trigger as TrustSection: it is not
              dev-only, because a warning that hides itself in production is a
              warning that ships. It goes when `reviewsArePlaceholder` goes,
              which is the same edit as putting real reviews in. */}
          {reviewsArePlaceholder && (
            <div
              role="note"
              className="border-warning-600/30 bg-clay-50 mb-8 max-w-3xl rounded-lg border-l-4 p-4"
            >
              <p className="text-clay-600 text-sm font-semibold">
                Placeholder content — not real customer reviews
              </p>
              <p className="text-ink-700 mt-1 text-sm">
                The testimonials below are invented and are here only so this
                section can be designed against realistic content. They must be
                replaced with genuine, attributable reviews before launch.
                Publishing them as-is would breach the DMCC Act 2024.
              </p>
            </div>
          )}

          <ul className="grid gap-6 md:grid-cols-2">
            {shownReviews.map((review) => (
              <li key={review.author}>
                <TestimonialCard testimonial={review} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={
          parish.copyTone === "extendedReach"
            ? `Got a bigger job on in ${parish.name}?`
            : `Need a roofer in ${parish.name}?`
        }
        intro={
          parish.copyTone === "extendedReach"
            ? `Tell us what you're planning and we'll give you an honest answer on whether we're the right firm for it.`
            : `Big or small, give us a ring and we'll come and have an honest look at it. No job too small, no pressure.`
        }
      />
    </>
  );
}
