import Image from "next/image";
import Link from "next/link";
import { absoluteUrl, contact } from "@/lib/design-tokens";
import { buildMetadata } from "@/lib/seo";
import {
  banksmanDayRate,
  bestFor,
  cherryPickerRates,
  operatorDayRate,
  whatYouGet,
} from "@/data/cherry-picker-hire";
import { galleryJobs } from "@/data/gallery";
import { services } from "@/data/services";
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
 * /cherry-picker-hire — operated cherry picker hire.
 *
 * A SEPARATE OFFERING, NOT A REPOSITIONING
 *
 * Everything else on this site sells small roof repairs — "the jobs most roofers
 * say no to". This is a different product with a different buyer: plant hire with
 * an operator, sold by the day at a published rate. The page is deliberately not
 * built on ServicePageLayout, which encodes the repair pages' argument (why the
 * small job matters → why big firms won't do it → free quote). Forcing this into
 * that shape would blur the distinction the client asked to keep clear.
 *
 * It stays `listed: false` in data/services.ts for the same reason: it is not one
 * of the roofing services, so it does not belong in the services grid, the footer's
 * Services list, or /services. It is reachable from its own nav item instead.
 *
 * THIS PAGE RESOLVES THE FORWARD REFERENCE. data/services.ts has carried an href
 * to /cherry-picker-hire since Prompt CP0, pointing at nothing. It points at
 * something now, which is what unblocks Prompts 4/5 to cross-link gallery jobs to
 * `service.href`.
 */

const service = services.find((entry) => entry.id === "cherry-picker-hire");
const photos =
  galleryJobs.find((job) => job.slug === "cherry-picker-hire")?.images ?? [];

// The id is written in this repo, not received from a URL, so a miss is a typo.
if (!service) {
  throw new Error("No cherry-picker-hire entry in data/services.ts");
}

const priceRange = {
  low: Math.min(...cherryPickerRates.map((rate) => rate.operatedDayRate)),
  high: Math.max(...cherryPickerRates.map((rate) => rate.operatedDayRate)),
};

export const metadata = buildMetadata({
  title: "Operated Cherry Picker Hire in Colne | Truck & Qualified Operator",
  description: `Operated cherry picker hire from Colne — the machine and a qualified operator, delivered, set up and worked on site. Day rates from £${priceRange.low} ex. VAT, fuel at cost.`,
  path: "/cherry-picker-hire",
  ogTitle: "Operated Cherry Picker Hire | Trusted Roof Repairs",
  ogDescription:
    "Truck-mounted cherry picker plus a qualified operator, by the day, from our Colne base.",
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

export default function CherryPickerHirePage() {
  /**
   * Service, not RoofingContractor — this is equipment hire and does not belong
   * in the roofing schema the rest of the site will use (Prompt 7 owns that
   * spine; this page must not be folded into it).
   *
   * The price is an AggregateOffer over the published day rates rather than 14
   * individual Offers. The rate is a real published figure, but it is not the
   * final cost: fuel is charged at cost on top and VAT is excluded. A range,
   * flagged `valueAddedTaxIncluded: false` and described in words, states what is
   * actually known. Fourteen precise per-model prices in a rich result would read
   * as a total that no customer will actually pay.
   *
   * No `aggregateRating` or `review` — see CLAUDE.md. No `yearsInOperation`, no
   * accreditation identifier: the certification is confirmed in prose but no
   * certificate number exists in this repo to assert as data.
   */
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Operated Cherry Picker Hire",
    serviceType: "Operated cherry picker hire",
    description:
      "Truck-mounted cherry picker hire with a qualified operator, delivered, set up and operated on site. Day rates exclude VAT; fuel is charged at cost and confirmed at quote.",
    url: absoluteUrl("/cherry-picker-hire"),
    provider: {
      "@type": "LocalBusiness",
      name: "Trusted Roof Repairs",
      telephone: contact.phoneHref.replace("tel:", ""),
      areaServed: "Colne, Lancashire",
    },
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "GBP",
      lowPrice: priceRange.low,
      highPrice: priceRange.high,
      offerCount: cherryPickerRates.length,
      valueAddedTaxIncluded: false,
      description: `Per-day rate for machine and operator, ex. VAT. Fuel charged at cost on top, confirmed at quote based on distance from the Colne base.`,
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

      <section className="pt-band pb-band-sm bg-limestone-50">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-3xl">
            <span className="text-ink-500 tracking-label mb-5 inline-block text-sm font-semibold uppercase">
              Plant hire
            </span>
            <h1 className="text-display-md">
              Operated cherry picker hire in Colne
            </h1>
            <div className="rule-pitch mt-4 h-1 w-20 rounded-full" />
            <p className="text-ink-700 mt-6 text-lg">
              A truck-mounted cherry picker{" "}
              <strong>and a qualified operator</strong>, by the day. We bring
              it, set it up, work it, and take it away — so you get the access
              you need without hiring a machine and working out the rest
              yourself.
            </p>
            <p className="text-ink-500 mt-4">
              Day rates from £{priceRange.low} ex. VAT, machine and operator
              included. Fuel at cost on top, confirmed when we quote.
            </p>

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

      <section
        className="py-band bg-limestone-100"
        aria-labelledby="operator-heading"
      >
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeading id="operator-heading" title="A qualified operator" />
          {/* States only what the client has confirmed holding. No certificate
              number, no accreditation logo, no "fully insured" — none of that is
              evidenced anywhere in this repo, and the live site's hero is in
              trouble for exactly that class of claim. */}
          <p className="text-ink-700 text-lg">
            The machine is worked by an operator holding the relevant operator
            certification for it (IPAF/CSCS as applicable). Working at height is
            the part of this job that goes wrong, and it is the part you are
            hiring out — so it is done by someone qualified to do it, not handed
            to you with the keys.
          </p>
          <p className="text-ink-500 mt-4">
            If you need to see the certification for your own site paperwork,
            ask when you ring and we&apos;ll get it to you.
          </p>
        </div>
      </section>

      <section className="py-band bg-white" aria-labelledby="best-for-heading">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            id="best-for-heading"
            title="What it's good for"
            intro="Anywhere you need to get someone safely to height and a ladder or tower won't do it. Some of the jobs it suits:"
          />
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {bestFor.map((use) => (
              <li
                key={use}
                className="border-limestone-200 flex items-center gap-3 rounded-lg border bg-white px-4 py-3.5"
              >
                <span className="bg-moss-50 text-moss-600 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <span className="text-ink-700">{use}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {photos.length > 0 && (
        <section
          className="py-band bg-limestone-50"
          aria-labelledby="photos-heading"
        >
          <div className="mx-auto max-w-6xl px-4">
            {/* "Example photos", not "a recent job". This folder is 12 frames
                sampled from work collected across roughly 21 months and two
                phones — it is a portfolio of the machine in use, not one job, and
                the page must not imply otherwise. */}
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

      <section className="py-band bg-white" aria-labelledby="pricing-heading">
        <div className="mx-auto max-w-4xl px-4">
          <SectionHeading
            id="pricing-heading"
            title="Day rates"
            intro={
              <>
                Every rate below is <strong>per day, ex. VAT</strong>. The
                operated rate is the machine plus our operator — that is the one
                most people want.
              </>
            }
          />

          {/* Scrolls in its own container rather than pushing the page sideways
              on a phone. */}
          <div className="border-limestone-200 overflow-x-auto rounded-xl border bg-white shadow-sm">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Cherry picker day rates by model, excluding VAT
              </caption>
              <thead>
                <tr className="border-limestone-200 bg-limestone-50 border-b">
                  <th
                    scope="col"
                    className="text-ink-900 px-5 py-3.5 text-sm font-bold"
                  >
                    Model
                  </th>
                  <th
                    scope="col"
                    className="text-ink-900 px-5 py-3.5 text-right text-sm font-bold"
                  >
                    Truck only
                  </th>
                  <th
                    scope="col"
                    className="text-ink-900 px-5 py-3.5 text-right text-sm font-bold"
                  >
                    With operator
                  </th>
                </tr>
              </thead>
              <tbody className="divide-limestone-200 divide-y">
                {cherryPickerRates.map((rate) => (
                  <tr key={rate.model}>
                    <th
                      scope="row"
                      className="text-ink-900 font-display px-5 py-3.5 font-extrabold"
                    >
                      {rate.model}
                    </th>
                    <td className="text-ink-500 px-5 py-3.5 text-right tabular-nums">
                      £{rate.truckDayRate}
                    </td>
                    <td className="text-ink-900 px-5 py-3.5 text-right font-semibold tabular-nums">
                      £{rate.operatedDayRate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* The three things the table does not say. All of them are the
              difference between a published rate and what someone actually pays,
              so none of them are footnote-sized on purpose. */}
          <ul className="text-ink-700 mt-6 space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-brand-700 mt-1 shrink-0">
                <CheckIcon className="h-4 w-4" />
              </span>
              <span>
                <strong>Operator is £{operatorDayRate}/day</strong> and is
                already included in the &ldquo;with operator&rdquo; column.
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
                needed. Let us know when you enquire and we&apos;ll confirm if
                you need one.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-brand-700 mt-1 shrink-0">
                <CheckIcon className="h-4 w-4" />
              </span>
              <span>
                <strong>Fuel is charged at cost on top.</strong> It depends on
                how far you are from our Colne base, so we confirm it when we
                quote rather than quoting you a made-up flat figure.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-brand-700 mt-1 shrink-0">
                <CheckIcon className="h-4 w-4" />
              </span>
              <span>
                <strong>Longer jobs are quoted.</strong> Operated hire is
                normally a standard working day. If you need several days, ring
                us and we&apos;ll price it properly.
              </span>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand
        title="Need access to height?"
        intro="Tell us what you need reaching and where you are, and we'll tell you which machine suits it and what the day will cost."
      />
    </>
  );
}
