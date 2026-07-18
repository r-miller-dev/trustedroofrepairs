import Image from "next/image";
import Link from "next/link";
import { absoluteUrl, contact } from "@/lib/design-tokens";
import { businessId, jsonLdScript } from "@/lib/seo";
import type { ListedService } from "@/data/services";
import type { ServicePageContent } from "@/data/service-content";
import { galleryJobs } from "@/data/gallery";
import { homeTown, type Parish } from "@/data/parishes";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/site/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ArrowRightIcon,
  CheckIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

/**
 * The shared shell for the service pages. Each page is then just its service
 * plus its copy — see data/service-content.ts.
 *
 * TWO SHAPES, ONE ARGUMENT. Without `town` this is the plain service page
 * (/gutters). With `town` it is that same service scoped to one place
 * (/gutters/preston). The substantive service explanation — why / what's
 * included / our process / FAQs — is IDENTICAL in both, and is meant to be: it
 * is the client's approved copy and it is true everywhere. A town page adds
 * exactly four things around that fixed core, and nothing rewrites it:
 *
 *   1. an H1 that names the town, and a breadcrumb back to the service page;
 *   2. a local intro module — distance, landmarks, and copyTone framing — built
 *      the same honest way as /areas/[slug], from data/parishes.ts;
 *   3. the town's own job photo in the evidence slot IF one exists for this exact
 *      service+town pair, otherwise the generic service photos, same as before;
 *   4. town-scoped meta (in townServicePage.tsx) and Service + LocalBusiness
 *      JSON-LD whose areaServed is that one town.
 *
 * COPYTONE IS NOT OPTIONAL. A Tier-4 town (Preston, Blackpool) is `extendedReach`
 * in data/parishes.ts: real projects happened there, but it is not routine local
 * coverage, and "your local Preston roofer, no job too small" would be false at
 * 28 miles. The intro module below splits on `parish.copyTone` exactly as the
 * area pages do — extendedReach gets project framing and openly turns small jobs
 * away; local gets the same-day, no-minimum framing. See townServiceIntro.
 *
 * WHERE THE LIVE SITE'S TESTIMONIAL USED TO GO. Every service page on the live
 * site closes with a customer quote, and all three are invented (see CLAUDE.md
 * and data/service-content.ts). This layout has no testimonial slot at all — not
 * an empty one, and not one behind a flag. The section in that position pulls the
 * real photographs from data/gallery.ts instead: a stranger's quote asks to be
 * believed; a photograph of the actual chimney does not. It fails safe too — if
 * no job matches, the section renders nothing rather than reaching for filler.
 * The JSON-LD carries no `review` or `aggregateRating` for the same reason.
 *
 * Band rhythm follows app/page.tsx: hero limestone-50, argument white,
 * offers limestone-100, evidence white, FAQs limestone-50, then the shared
 * brand-600 close.
 */

/** "Alkincoats Park", "Alkincoats Park or Colne Market", "A, B or C". Matches
 *  the joiner on /areas/[slug] so landmark phrasing reads identically. */
function joinLandmarks(landmarks: string[]): string {
  if (landmarks.length <= 1) return landmarks[0] ?? "";
  return `${landmarks.slice(0, -1).join(", ")} or ${landmarks.at(-1)}`;
}

/**
 * Where the town sits, in a homeowner's words rather than a council's — the
 * counterpart of the districtSentence on /areas/[slug], and only used by the
 * expanded Tier 1–2 intro below. Three genuinely different things to say, all
 * drawn straight from data/parishes.ts and all true: over the county border
 * (which this Lancashire business crosses on purpose); our own borough of
 * Pendle; and the rest of Lancashire in between. The "in the {district} area"
 * clause is dropped where the district name just repeats the county (Skipton is
 * "North Yorkshire" in both), which would otherwise read as padding.
 */
function districtSentence(parish: Parish): string {
  if (parish.county !== "Lancashire") {
    const area =
      parish.district === parish.county ? "" : `, in the ${parish.district} area`;
    return `${parish.name} is over the county line in ${parish.county}${area} — a border we've crossed for work for years, and one that has never made much odds to a leaking roof.`;
  }
  if (parish.district === "Pendle") {
    return `${parish.name} is in Pendle, the same borough we're in, so it's very much our own patch.`;
  }
  return `${parish.name} is in ${parish.district}, just along from our usual patch in Pendle.`;
}

/**
 * The local intro module's copy. Three shapes now, and — as on /areas/[slug] —
 * they are not variations on each other.
 *
 * `extendedReach` (Tier 4) is written to turn small jobs away. The only concrete
 * claim it makes about the town is the one that is true: that projects have
 * happened there. It never says "we've done {this service} in {town}", because
 * for the Tier-4 towns the actual evidence is out-of-scope work (industrial
 * roofing in Preston) that the gallery does not even publish — so the service
 * offer there is conditional ("we'd be glad to talk it through"), and the honest
 * last line pointing small jobs elsewhere is the part that must survive any
 * rewrite.
 *
 * `local` splits on TIER, not just tone, because audit finding C1 is about
 * content depth and the fix is deliberately uneven:
 *
 *  - TIER 1–2 (`townServiceIntroExpanded`) get a bespoke ~150-word block, built
 *    the same honest way CP2's town pages are (data/parishes.ts landmarks,
 *    district, real road distance) so each of the 114 pages carries genuinely
 *    localized detail rather than the same 50 words with the name swapped in.
 *    These are the pages we want indexed and competing.
 *
 *  - TIER 3 keeps the original short block. Those pages are noindexed and
 *    canonicalised to their /areas/{town} page (see townServicePage.tsx), so
 *    /areas/{town} is what represents the town in search — expanding a page we
 *    are telling Google not to index would be wasted effort and a mixed signal.
 *
 * The home town (distance 0) gets its own wording rather than "0 miles away".
 */
function townServiceIntro(
  content: ServicePageContent,
  parish: Parish,
): string[] {
  const noun = content.localNoun;

  if (parish.copyTone === "extendedReach") {
    return [
      `We've completed roofing projects in ${parish.name}. It's about ${parish.distanceFromBaseMiles} miles from our base in ${homeTown}, so it isn't somewhere we'd come out to for a small one-off job — but for larger or planned ${noun}, we'd be glad to talk it through.`,
      `If it's a small day-to-day repair you need in ${parish.name}, you'll be better off with someone on your own doorstep, and we'll say so rather than waste your time.`,
    ];
  }

  if (parish.tier <= 2) {
    return townServiceIntroExpanded(content, parish);
  }

  // Tier 3 — the original short block, kept deliberately: these pages are
  // noindexed and canonicalised to /areas/{town}, so they are not expanded.
  const landmarks = joinLandmarks(parish.nearbyLandmarks);

  if (parish.distanceFromBaseMiles === 0) {
    return [
      `${parish.name} is our home town — we're based right here. If you need ${noun}, we're minutes away, whether you're near ${landmarks} or anywhere else in ${parish.name}, and there's no minimum job.`,
    ];
  }

  return [
    `We're based in ${homeTown}, about ${parish.distanceFromBaseMiles} miles from ${parish.name}, so it's a short run for us. If you're near ${landmarks} and need ${noun}, it's the same quick callout, and there's no minimum job size.`,
  ];
}

/**
 * The Tier 1–2 intro — a bespoke ~150-word block per town, the C1 content-depth
 * fix. Every specific in here is a real field from data/parishes.ts (the
 * landmarks, the road distance, the district and county), assembled the same way
 * CP2's cherryPickerTownPage builds its intro: lead paragraph anchored on the
 * service and the town's own landmarks, then a place paragraph that says where
 * the town actually sits and what that means for a callout. The service noun
 * varies the copy across the six services, and districtSentence varies it across
 * the towns, so no two of the 114 pages read the same — and nothing here is spun
 * padding: it is only ever things this file can back.
 */
function townServiceIntroExpanded(
  content: ServicePageContent,
  parish: Parish,
): string[] {
  const noun = content.localNoun;
  const landmarks = joinLandmarks(parish.nearbyLandmarks);

  if (parish.distanceFromBaseMiles === 0) {
    return [
      `${parish.name} is our home town — it's where we're based, so it doesn't get more local than ${noun} here. We're right in the middle of it, a few minutes from ${landmarks}, and there's no minimum job: one slipped tile or a single blocked downpipe is a perfectly good reason to pick up the phone, the kind of small work the bigger firms can't be bothered to turn out for.`,
      `Being on the doorstep is the real difference. We can usually get out to look at a roof in ${parish.name} quickly, tell you honestly what it needs, and sort the small jobs before they turn into big ones — and from the streets around ${landmarks} to the estates on the edge of town, it's all a short run from the van, never a call-out dressed up as a special trip.`,
    ];
  }

  return [
    `Looking for ${noun} in ${parish.name}? We're based about ${parish.distanceFromBaseMiles} miles away in ${homeTown}, so it's a short, familiar run out to you, from the streets around ${landmarks} to anywhere else in ${parish.name}. There's no minimum job size: the small work the bigger outfits can't be bothered to turn out for is exactly what we do, ${noun} included.`,
    `${districtSentence(parish)} So a job out here is a normal callout for us, not a special trip — tell us what the roof's doing, send a photo if it's easier, and we'll give you an honest steer on what it needs and what it's likely to cost before we're up the ladder.`,
  ];
}

/**
 * The page's structured data: the Service it describes, plus a FAQPage built
 * from the same approved Q&A the page renders below.
 *
 * EMITTED ON BOTH SHAPES. The base head-term pages (`/gutters`) are the ones
 * most likely to rank and earn links, so they must not be left carrying only
 * the sitewide business node — an earlier version gated this whole block on
 * `town`, leaving the flagship pages with no `Service` at all (audit C2). Now it
 * renders unconditionally; `town` only decides whether the Service is scoped to
 * a place.
 *
 * PROVIDER IS A REFERENCE, NOT A REDECLARATION. `provider` points at the single
 * business node — `businessId`, declared once in the root layout (lib/seo.ts) —
 * rather than a fresh RoofingContractor per page. The previous version redeclared
 * that node here with the *display* phone format (`07486 534895`, vs the
 * canonical `+447486534895`) and a trailing-slash `url`, which a crawler reads
 * as a second, conflicting definition of the same `@id` across 150+ pages
 * (audit C3). One node, referenced everywhere; `areaServed` is what scopes a
 * town page to its place.
 *
 * Deliberately absent, same as before and for the same reasons (CLAUDE.md):
 * `aggregateRating`/`review` (they live on the business node in lib/seo.ts, not
 * here) and `geo`/street address/openingHours (nothing in reference/ records
 * them; §0 says do not invent). `FAQPage` is Google-rich-result-ineligible on a
 * commercial site (Aug 2023) but is read by AI answer engines — the reason for
 * adding it to these pages; see lib/seo.ts.
 */
function serviceJsonLd(
  service: ListedService,
  content: ServicePageContent,
  town: { parish: Parish; href: string } | undefined,
) {
  const serviceNode = {
    "@type": "Service",
    name: town
      ? `${service.formalName} in ${town.parish.name}`
      : service.formalName,
    serviceType: service.formalName,
    // Listed, rendered services always have an href (resolveService throws
    // otherwise); `?? ""` only satisfies the `string | null` type.
    url: absoluteUrl(town ? town.href : service.href ?? ""),
    provider: { "@id": businessId },
    ...(town
      ? {
          areaServed: {
            "@type": "Place",
            name: town.parish.name,
            address: {
              "@type": "PostalAddress",
              addressLocality: town.parish.name,
              addressRegion: town.parish.county,
              addressCountry: "GB",
            },
          },
        }
      : {}),
  };

  const graph: Record<string, unknown>[] = [serviceNode];

  if (content.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: content.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

export function ServicePageLayout({
  service,
  content,
  town,
}: {
  service: ListedService;
  content: ServicePageContent;
  /**
   * The town this service page is scoped to, or undefined for the plain service
   * page. When set, everything town-specific above switches on; when unset the
   * page renders exactly as the four original service pages always have.
   */
  town?: { parish: Parish; href: string };
}) {
  const { icon: Icon } = service;

  // The town's OWN job for this exact service, if the client has one. `matchedTown`
  // and `matchedService` are both foreign keys onto their data files; requiring
  // both is what makes this photo honestly "our {service} work in {town}" rather
  // than either a job of this kind somewhere else or any job at all in the town.
  const townJob = town
    ? galleryJobs.find(
        (job) =>
          job.matchedService === service.id &&
          job.matchedTown === town.parish.slug,
      )
    : undefined;

  // Real jobs for this service, newest folder order as gallery.ts lists them,
  // the town's own job first where there is one. Capped at three: a taster
  // pointing at /gallery, not a second gallery.
  const evidence = [
    ...(townJob ? [townJob] : []),
    ...galleryJobs.filter(
      (job) => job.matchedService === service.id && job !== townJob,
    ),
  ].slice(0, 3);

  const intro = town ? townServiceIntro(content, town.parish) : null;

  return (
    <>
      <script
        type="application/ld+json"
        // jsonLdScript escapes `<` so a literal "</script>" inside any string
        // can't close this tag early. Renders on the base page and the town
        // variants alike — see serviceJsonLd.
        dangerouslySetInnerHTML={{
          __html: jsonLdScript(serviceJsonLd(service, content, town)),
        }}
      />


      <section className="pt-band pb-band-sm bg-limestone-50">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-3xl">
            {town && service.href ? (
              // On a town page the service name is already in the H1, so the
              // eyebrow becomes a route back up to the service's own page rather
              // than repeating the label. Mirrors the breadcrumb on /areas/[slug].
              <Link
                href={service.href}
                className="text-ink-500 hover:text-brand-800 mb-5 inline-flex items-center gap-2 text-sm font-semibold transition-colors"
              >
                <ArrowRightIcon className="h-4 w-4 rotate-180" />
                {service.formalName}
              </Link>
            ) : (
              <span className="text-ink-500 mb-5 inline-flex items-center gap-2 text-sm font-semibold">
                <Icon className="text-brand-700 h-5 w-5" />
                {service.formalName}
              </span>
            )}

            <h1 className="text-display-md">
              {town
                ? `${service.formalName} in ${town.parish.name}`
                : content.heading}
            </h1>
            <div className="rule-pitch mt-4 h-1 w-20 rounded-full" />
            <p className="text-ink-700 mt-6 text-lg">{content.standfirst}</p>

            {intro && (
              // The local module. Kept inside the hero (one band, so the rhythm
              // below is untouched) but visually set apart from the shared
              // standfirst, because for an extendedReach town it says something
              // the standfirst does not: that this isn't small-job country.
              <div className="border-limestone-200 mt-8 rounded-xl border bg-white p-6 shadow-sm">
                <h2 className="text-ink-900 mb-3 inline-flex items-center gap-2 text-base font-extrabold">
                  <MapPinIcon className="text-brand-600 h-5 w-5" />
                  {town!.parish.copyTone === "extendedReach"
                    ? `Working in ${town!.parish.name}`
                    : `Serving ${town!.parish.name}`}
                </h2>
                <div className="text-ink-700 space-y-3">
                  {intro.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={contact.phoneHref} size="lg" data-track="call">
                <PhoneIcon />
                Call for a quote
              </Button>
              <Button
                href={contact.whatsappHref}
                variant="whatsapp"
                size="lg"
                data-track="whatsapp"
              >
                <WhatsAppIcon />
                Send a photo
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-band bg-white" aria-labelledby="why-heading">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-3xl">
            <SectionHeading id="why-heading" title={content.why.title} />
            {content.why.body.map((paragraph) => (
              <p key={paragraph} className="text-ink-700 mt-4 text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section
        className="py-band bg-limestone-100"
        aria-labelledby="offers-heading"
      >
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            id="offers-heading"
            title={content.offers.title}
            intro={content.offers.intro}
          />
          <ul className="grid gap-6 md:grid-cols-3">
            {content.offers.items.map((item) => (
              <li key={item.title}>
                <div className="border-limestone-200 flex h-full flex-col rounded-xl border bg-white p-6 shadow-sm">
                  <h3 className="text-ink-900 font-display mb-2 text-xl font-extrabold">
                    {item.title}
                  </h3>
                  <p className="text-ink-700">{item.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {evidence.length > 0 && (
        <section
          className="py-band bg-white"
          aria-labelledby="evidence-heading"
        >
          <div className="mx-auto max-w-6xl px-4">
            <SectionHeading
              id="evidence-heading"
              title={
                townJob
                  ? `This job, here in ${town!.parish.name}`
                  : "This job, on real roofs"
              }
              intro={
                townJob
                  ? // Honest about the town precisely because it can be: this
                    // photo really is this service, in this town. Same standard
                    // the area page sets when jobsIn(slug) hits.
                    `Photos from jobs of this kind that we've actually done — including one here in ${town!.parish.name}. Taken on site by us, not bought from a stock library.`
                  : "Photos from jobs of this kind that we've actually done. Taken on site by us, not bought from a stock library."
              }
              align="between"
              action={
                <Link
                  href="/gallery"
                  className="text-brand-700 hover:text-brand-800 inline-flex items-center gap-2 font-semibold"
                >
                  See all our work
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              }
            />

            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {evidence.map((job) => {
                const cover = job.images[0];
                return (
                  <li key={job.slug}>
                    <Link
                      href={`/gallery/${job.slug}`}
                      // h-full: the card's border is on this link, not the li,
                      // so without it a job whose title wraps to two lines makes
                      // a visibly taller card than its neighbours.
                      className="group border-limestone-200 ease-out-soft block h-full overflow-hidden rounded-xl border bg-white shadow-sm transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-offset-[-2px]"
                    >
                      <div className="bg-limestone-100 relative aspect-[4/3] overflow-hidden">
                        <Image
                          src={cover.src}
                          alt={cover.alt}
                          fill
                          loading="lazy"
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="ease-out-soft object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="text-ink-900 font-display text-lg font-extrabold">
                          {job.title}
                        </h3>
                        <p className="text-ink-500 mt-1 text-sm">
                          {job.images.length} photos
                        </p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      <section
        className="py-band bg-limestone-50"
        aria-labelledby="pitch-heading"
      >
        <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="pitch-heading" title={content.pitch.title} />
            {content.pitch.body.map((paragraph) => (
              <p key={paragraph} className="text-ink-700 mt-4 text-lg">
                {paragraph}
              </p>
            ))}
          </div>
          <ul className="space-y-4 self-center">
            {content.pitch.points.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="bg-moss-50 text-moss-600 mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <span className="text-ink-700 text-lg">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-band bg-white" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeading id="faq-heading" title="Common questions" />
          {/* Native disclosure rather than a JS accordion: it is keyboard and
              screen-reader correct for free, works before hydration, and the
              browser's own find-in-page can open it. */}
          <div className="divide-limestone-200 border-limestone-200 divide-y border-t border-b">
            {content.faqs.map((faq) => (
              <details key={faq.question} className="group">
                <summary className="text-ink-900 font-display flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-extrabold [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="text-brand-700 ease-out-soft shrink-0 transition-transform duration-200 group-open:rotate-90">
                    <ArrowRightIcon className="h-5 w-5" />
                  </span>
                </summary>
                <p className="text-ink-700 pb-5">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title={town ? townCtaTitle(content, town.parish) : content.cta.title}
        intro={town ? townCtaIntro(town.parish) : content.cta.intro}
      />
    </>
  );
}

/** The closing CTA heading on a town page — copyTone-aware, like the area page's. */
function townCtaTitle(content: ServicePageContent, parish: Parish): string {
  return parish.copyTone === "extendedReach"
    ? `Got ${content.localNoun} planned in ${parish.name}?`
    : `Need ${content.localNoun} in ${parish.name}?`;
}

/**
 * The closing CTA intro on a town page. Same copyTone split one last time: an
 * extendedReach town is asked about a bigger job, a local town is offered the
 * no-minimum callout.
 */
function townCtaIntro(parish: Parish): string {
  return parish.copyTone === "extendedReach"
    ? `Tell us what you're planning in ${parish.name} and we'll give you an honest answer on whether we're the right firm for it.`
    : `Anywhere in ${parish.name}, big job or small, give us a ring and we'll come and have an honest look. No job too small, no pressure.`;
}
