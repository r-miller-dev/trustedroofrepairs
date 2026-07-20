import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { absoluteUrl, contact } from "@/lib/design-tokens";
import { buildMetadata } from "@/lib/seo";
import {
  banksmanDayRate,
  cherryPickerRates,
  operatorDayRate,
  whatYouGet,
} from "@/data/cherry-picker-hire";
import { galleryJobs } from "@/data/gallery";
import { parishes, parishBySlug, homeTown, type Parish } from "@/data/parishes";
import { Button } from "@/components/ui/Button";
import { CtaBand } from "@/components/site/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ArrowRightIcon,
  CheckIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";

/**
 * /cherry-picker-hire/[town] — operated cherry picker hire scoped to one town,
 * generated for every town in `parishes` (dynamicParams=false, so any other slug
 * 404s).
 *
 * WHY THIS IS A SEPARATE COMPONENT, not the roofing townServicePage template.
 *
 * The roofing town pages (townServicePage.tsx → ServicePageLayout) encode the
 * repair pages' argument AND their two-tier local/extendedReach tone split: a
 * far-away town gets apologetic, work-turning-away copy because a 45-mile run for
 * a gutter clean is a genuine bad fit. Cherry picker hire does not have that
 * problem. It is a day-rate service with fuel charged at cost from the Colne
 * base, so distance self-corrects in the price — a customer 30 miles out simply
 * pays more fuel, confirmed at quote. There is nothing to apologise for, so the
 * copy is deliberately CONSISTENT and CONFIDENT across all 31 towns rather than
 * splitting on tier. Do not "fix" this to match the roofing pattern — the
 * difference is the point, and it follows CP1's bespoke build (data/cherry-
 * picker-hire.ts, app/(marketing)/cherry-picker-hire/page.tsx), not the roofing
 * template.
 *
 * What it reuses from the roofing town pages is the DATA and the SEO shape: the
 * town facts from data/parishes.ts (landmarks, distance, county) and a
 * Service + LocalBusiness graph with areaServed set to the one town. What it does
 * NOT reuse is the roofing copy templates or the RoofingContractor schema spine —
 * this is plant hire, kept out of the roofing entity on purpose (see CP1).
 */
export const townSlugs = parishes.map((parish) => parish.slug);

export function cherryPickerTownStaticParams() {
  return townSlugs.map((town) => ({ town }));
}

/**
 * The generic equipment/operator photos CP1 already shows on the base page. The
 * cherry-picker-hire gallery job has `matchedTown: null` — it is a multi-year
 * portfolio of the machine in use, not work tied to one location — so every town
 * shows the same set, and no page implies these frames were shot in that town.
 */
const photos =
  galleryJobs.find((job) => job.slug === "cherry-picker-hire")?.images ?? [];

/**
 * The pricing teaser figures. The full 14-model table is NOT repeated on 31
 * pages — that is a lot of duplicated content and the table has one home. These
 * are the two numbers the teaser needs plus the range for the JSON-LD.
 *
 * `fromTruck` is the cheapest truck-only day rate, matching the base page's
 * "Day rates from £156" phrasing. Derived, not written, so a rate change in the
 * data flows through here.
 */
const fromTruck = Math.min(...cherryPickerRates.map((rate) => rate.truckDayRate));
const priceRange = {
  low: Math.min(...cherryPickerRates.map((rate) => rate.operatedDayRate)),
  high: Math.max(...cherryPickerRates.map((rate) => rate.operatedDayRate)),
};

/** "Alkincoats Park", "Alkincoats Park or Colne Market", "A, B or C". */
function joinLandmarks(landmarks: string[]): string {
  if (landmarks.length <= 1) return landmarks[0] ?? "";
  return `${landmarks.slice(0, -1).join(", ")} or ${landmarks.at(-1)}`;
}

/**
 * Where the town sits, in the cherry-picker voice — the counterpart of the area
 * page's districtSentence, and confident rather than apologetic. Three genuinely
 * different things to say: our home town; over the Yorkshire border (which this
 * business crosses on purpose and the truck crosses every week); and the rest of
 * Lancashire in between.
 */
function placeSentence(parish: Parish): string {
  if (parish.distanceFromBaseMiles === 0) {
    return `${parish.name} is our home town, so there's barely a run on it at all.`;
  }
  if (parish.county !== "Lancashire") {
    return `${parish.name} is over the county line in ${parish.county}, but the border makes no odds to a truck — we're across it most weeks.`;
  }
  return `${parish.name} is a straightforward run from us.`;
}

/**
 * The localized intro — two paragraphs, genuinely specific to the town, not spun
 * text with the name swapped in. The real per-town material is the landmark names
 * (researched per town in data/parishes.ts), the real road distance, and the
 * county. The framing is the SAME confident day-rate + fuel-at-cost message on
 * every page — see the component header for why that consistency is deliberate.
 */
function introParagraphs(parish: Parish): string[] {
  const landmarks = joinLandmarks(parish.nearbyLandmarks);

  const lead = `Need to get someone safely to height in ${parish.name}? We hire out a truck-mounted cherry picker with a qualified operator to work it — brought to the job, set up and run on site, whether that's a shopfront in the middle of ${parish.name} or a roof out near ${landmarks}.`;

  // The home town never gets an "about 0 miles from our Colne base" line — that
  // is the exact unguarded phrasing the area page took pains to avoid. Its fuel
  // sentence is worded for a base that IS the town.
  const place =
    parish.distanceFromBaseMiles === 0
      ? `We'll bring the truck out to you. ${placeSentence(parish)} The day rate is the day rate; fuel is charged at cost and confirmed when we quote, and on a job here in ${parish.name} there's next to none of it. Further afield it simply carries a bit more — nothing hidden either way.`
      : `We'll bring the truck out to you. ${placeSentence(parish)} It's about ${parish.distanceFromBaseMiles} ${parish.distanceFromBaseMiles === 1 ? "mile" : "miles"} from our Colne base, and that distance is the only thing that changes: fuel is charged at cost on top of the day rate, worked out on the run out to ${parish.name} and confirmed when we quote. A job further out simply carries a bit more fuel — nothing hidden, and no reason not to ask.`;

  return [lead, place];
}

/**
 * Resolve a town slug to its parish, or 404. With dynamicParams=false the slug
 * can only come from `townSlugs` (derived from parishes here, so the two cannot
 * drift), but the guard keeps the type honest and mirrors townServicePage.tsx.
 */
function resolveTown(townSlug: string): Parish {
  const parish = parishBySlug(townSlug);
  if (!parish) notFound();
  return parish;
}

export async function cherryPickerTownMetadata(
  params: Promise<{ town: string }>,
): Promise<Metadata> {
  const { town } = await params;
  const parish = resolveTown(town);

  const title = `Cherry Picker Hire in ${parish.name} | Truck & Operator`;
  const description = `Operated cherry picker hire in ${parish.name}, ${parish.county} — the machine and a qualified operator, brought to the job. Day rates from £${fromTruck} ex. VAT, plus operator and fuel at cost, confirmed at quote.`;

  return buildMetadata({
    title,
    description,
    path: `/cherry-picker-hire/${parish.slug}`,
    ogTitle: `Operated Cherry Picker Hire in ${parish.name} | Trusted Roof Repairs`,
    ogDescription: `Truck-mounted cherry picker plus a qualified operator, by the day, out to ${parish.name} from our Colne base.`,
    images: photos[0]
      ? [
          {
            url: photos[0].src,
            width: photos[0].width,
            height: photos[0].height,
            alt: photos[0].alt,
          },
        ]
      : undefined,
  });
}

export async function CherryPickerTownPage({
  params,
}: {
  params: Promise<{ town: string }>;
}) {
  const { town } = await params;
  const parish = resolveTown(town);
  const [lead, place] = introParagraphs(parish);

  /**
   * Service + LocalBusiness, with areaServed set to THIS town — same shape as the
   * roofing town pages' Service node, but a plain LocalBusiness provider rather
   * than the RoofingContractor spine. This is equipment hire and is kept out of
   * the roofing entity on purpose (see CP1); it must not be folded into the
   * site-wide business node.
   *
   * The offer is an AggregateOffer over the published day rates, VAT excluded and
   * described in words, exactly as CP1 does it: the rate is real but is not the
   * final cost (fuel at cost on top), so a precise per-model price in a rich
   * result would read as a total no customer actually pays. No aggregateRating or
   * review, no accreditation identifier — none of that is evidenced in this repo
   * (CLAUDE.md).
   */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Operated Cherry Picker Hire in ${parish.name}`,
    serviceType: "Operated cherry picker hire",
    description: `Truck-mounted cherry picker hire with a qualified operator in ${parish.name}, ${parish.county} — delivered, set up and operated on site. Day rates exclude VAT; fuel is charged at cost and confirmed at quote.`,
    url: absoluteUrl(`/cherry-picker-hire/${parish.slug}`),
    provider: {
      "@type": "LocalBusiness",
      name: "Trusted Roof Repairs",
      telephone: contact.phoneHref.replace("tel:", ""),
      address: {
        "@type": "PostalAddress",
        addressLocality: homeTown,
        addressRegion: "Lancashire",
        addressCountry: "GB",
      },
      areaServed: {
        "@type": "Place",
        name: parish.name,
      },
    },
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
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "GBP",
      lowPrice: priceRange.low,
      highPrice: priceRange.high,
      offerCount: cherryPickerRates.length,
      valueAddedTaxIncluded: false,
      description: `Per-day rate for machine and operator, ex. VAT. Fuel charged at cost on top, confirmed at quote based on distance from the Colne base to ${parish.name}.`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="pt-band-sm pb-band-sm bg-limestone-50">
        <div className="mx-auto max-w-6xl px-4">
          <nav aria-label="Breadcrumb" className="mb-6">
            <Link
              href="/cherry-picker-hire"
              className="text-ink-500 hover:text-brand-800 inline-flex items-center gap-2 text-sm font-semibold transition-colors"
            >
              <ArrowRightIcon className="h-4 w-4 rotate-180" />
              Cherry picker hire
            </Link>
          </nav>

          <div className="max-w-3xl">
            <span className="text-ink-500 tracking-label mb-5 inline-block text-sm font-semibold uppercase">
              Plant hire
            </span>
            <h1 className="text-display-md">
              Cherry picker hire in {parish.name}
            </h1>
            <div className="rule-pitch mt-4 h-1 w-20 rounded-full" />

            <div className="text-ink-700 mt-6 space-y-4 text-lg">
              <p>{lead}</p>
              <p>{place}</p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={contact.phoneHref} size="lg" data-track="call">
                <PhoneIcon />
                Call {contact.phoneDisplay}
              </Button>
              <Button
                href={contact.whatsappHref}
                variant="whatsapp"
                size="lg"
                data-track="whatsapp"
              >
                <WhatsAppIcon />
                WhatsApp us
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-band bg-white" aria-labelledby="get-heading">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            id="get-heading"
            title="What you get for the day rate"
          />
          <ul className="grid gap-6 md:grid-cols-3">
            {whatYouGet.map((item) => (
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

      {/* Pricing TEASER, not the full table. The complete 14-model card lives on
          /cherry-picker-hire and is not duplicated across 31 town pages. */}
      <section
        className="py-band bg-limestone-100"
        aria-labelledby="pricing-heading"
      >
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeading
            id="pricing-heading"
            title={`What it costs in ${parish.name}`}
          />
          <div className="border-limestone-200 rounded-xl border bg-white p-6 shadow-sm sm:p-8">
            <p className="text-ink-900 font-display text-2xl font-extrabold">
              Day rates from £{fromTruck}{" "}
              <span className="text-ink-500 text-lg font-semibold">
                ex. VAT
              </span>
            </p>
            <ul className="text-ink-700 mt-5 space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-brand-700 mt-1 shrink-0">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <span>
                  That&apos;s the truck on its own. Add{" "}
                  <strong>£{operatorDayRate}/day</strong> for the qualified
                  operator to work it — the machine-and-operator rate is what
                  most people want.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-700 mt-1 shrink-0">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <span>
                  A banksman can be provided if your site needs one, for an
                  extra <strong>£{banksmanDayRate}/day</strong> — useful on
                  tighter sites or where traffic/pedestrian management is
                  needed. Let us know when you enquire and we&apos;ll confirm
                  if you need one.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-700 mt-1 shrink-0">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <span>
                  <strong>Fuel at cost on top</strong>, worked out on the run to{" "}
                  {parish.name} and confirmed when we quote — never a made-up
                  flat figure.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-brand-700 mt-1 shrink-0">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <span>
                  Rates run up to £{priceRange.high}/day operated for the biggest
                  machines, by reach and model.
                </span>
              </li>
            </ul>
            <Link
              href="/cherry-picker-hire#pricing-heading"
              className="text-brand-700 hover:text-brand-800 mt-6 inline-flex items-center gap-2 font-semibold"
            >
              See the full rate card — all 14 machines
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section
        className="py-band bg-white"
        aria-labelledby="operator-heading"
      >
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeading id="operator-heading" title="A qualified operator" />
          {/* Same claim as CP1, and no more: the client confirmed the operator
              holds the relevant certification. No certificate number, no
              accreditation logo, no "fully insured" — none of that is evidenced
              in this repo, and the live site's hero is in trouble for exactly
              that class of claim. */}
          <p className="text-ink-700 text-lg">
            The machine is worked by an operator holding the relevant operator
            certification for it (IPAF/CSCS as applicable). Working at height is
            the part of this job that goes wrong, and it&apos;s the part
            you&apos;re hiring out — so in {parish.name} it&apos;s done by
            someone qualified to do it, not handed to you with the keys.
          </p>
          <p className="text-ink-500 mt-4">
            If you need to see the certification for your own site paperwork,
            ask when you ring and we&apos;ll get it to you.
          </p>
        </div>
      </section>

      {photos.length > 0 && (
        <section
          className="py-band bg-limestone-50"
          aria-labelledby="photos-heading"
        >
          <div className="mx-auto max-w-6xl px-4">
            {/* Generic portfolio photos, shared across every town. The caption
                never says they were taken in this town, because they weren't —
                the gallery job has no matchedTown. */}
            <SectionHeading
              id="photos-heading"
              title="The machine, on real jobs"
              intro="Example photos of our own cherry picker work, taken on site over the last few years. Not one job — a sample of what it gets used for."
              align="between"
              action={
                <Link
                  href="/gallery/cherry-picker-hire"
                  className="text-brand-700 hover:text-brand-800 inline-flex items-center gap-2 font-semibold"
                >
                  See the full set
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              }
            />
            <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {photos.slice(0, 4).map((photo) => (
                <li key={photo.src}>
                  <div className="border-limestone-200 bg-limestone-100 relative aspect-[3/4] overflow-hidden rounded-lg border">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      loading="lazy"
                      sizes="(min-width: 1024px) 25vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand
        title={`Need access to height in ${parish.name}?`}
        intro={`Tell us what you need reaching and we'll tell you which machine suits it, and what the day — fuel included — will cost.`}
      />
    </>
  );
}
