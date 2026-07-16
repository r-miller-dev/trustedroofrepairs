import Link from "next/link";
import { absoluteUrl } from "@/lib/design-tokens";
import { buildMetadata } from "@/lib/seo";
import { homeTown, parishes } from "@/data/parishes";
import { galleryJobs } from "@/data/gallery";
import { listedServices } from "@/data/services";
import { PromiseSection } from "@/components/home/PromiseSection";
import { CtaBand } from "@/components/site/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";

/**
 * /about — written from what is actually confirmed, and nothing else.
 *
 * THE LINE THIS PAGE WALKS. An about page is where a trades site reaches for
 * "established 1998", "over 20 years' experience", "fully insured and
 * accredited". Every one of those is off-limits here: there is still no real
 * founding date or years-established figure (an open TODO in the rebuild plan,
 * §0 says do not invent one), and no confirmed insurance or accreditation. The
 * live site's hero is in trouble with the DMCC Act for exactly that class of
 * claim — see CLAUDE.md — so this page must not reintroduce it in prose.
 *
 * What it DOES say is all sourced: Colne-based; a small-jobs specialist by
 * choice; real work shown in the gallery; and the site's own established
 * promises, which are rendered from the SAME PromiseSection the homepage uses so
 * there is one copy of them. The one certification mentioned is the cherry-picker
 * operator's, stated exactly as scoped on that page — specific to that service,
 * not a general roofing accreditation, and the two are deliberately not blurred.
 *
 * JSON-LD is AboutPage + BreadcrumbList only: no foundingDate, no
 * yearsInOperation, no aggregateRating/review, no accreditation identifier —
 * because none of those exist as fact in this repo to assert. Prompt 7 owns the
 * sitewide business node; this page does not fabricate one.
 */
export const metadata = buildMetadata({
  title: "About Us",
  description: `Trusted Roof Repairs is a ${homeTown}-based team specialising in the small roof jobs bigger firms turn down — leaks, gutters, slipped tiles and chimneys, done honestly and tidily across Pendle.`,
  path: "/about",
  ogTitle: "About Trusted Roof Repairs | Colne's Small-Jobs Specialists",
  ogDescription: `A local ${homeTown} team doing the small roof repairs properly — honest upfront prices, real photos of real work, and someone who actually answers the phone.`,
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": absoluteUrl("/about"),
      url: absoluteUrl("/about"),
      name: "About Trusted Roof Repairs",
      description: `Who we are: a ${homeTown}-based team specialising in small roof repairs across Pendle and the surrounding towns.`,
    },
    {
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
          name: "About",
          item: absoluteUrl("/about"),
        },
      ],
    },
  ],
};

/** Real photographed jobs back the "real work" claim rather than a stock line. */
const jobCount = galleryJobs.length;

export default function AboutPage() {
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
              About us
            </span>
            <h1 className="text-display-md">
              The small roof jobs, done properly
            </h1>
            <div className="rule-pitch mt-4 h-1 w-20 rounded-full" />
            <p className="text-ink-700 mt-6 text-lg">
              We&apos;re a {homeTown}-based roofing team, and we&apos;ve built
              what we do around the jobs the big companies won&apos;t touch — a
              slipped tile, a blocked gutter, a small leak that&apos;s driving
              you mad. The little things that matter to your home but are too
              small for most firms to bother with.
            </p>
          </div>
        </div>
      </section>

      <section className="py-band bg-white" aria-labelledby="who-heading">
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeading id="who-heading" title="Who we are" />
          <div className="text-ink-700 space-y-4 text-lg">
            <p>
              Trusted Roof Repairs is a local outfit based in {homeTown},
              covering Pendle, the West Craven villages, the Ribble Valley and
              over the border into North and West Yorkshire &mdash;{" "}
              {parishes.length} towns and villages in all. Keeping it local is
              the point: it means we can get to you quickly, and it keeps us
              accountable to the people we work for.
            </p>
            <p>
              We chose to specialise in small repairs on purpose. Plenty of
              roofers only want the big re-roofs, and homeowners with a single
              cracked slate or an overflowing gutter get left ringing round for
              someone who&apos;ll turn up. That someone is us. There&apos;s no
              minimum job in the towns around us, and no job too small to be
              worth doing well.
            </p>
            <p>
              We&apos;re not going to tell you we&apos;ve been going for a
              certain number of years or wave accreditation logos at you that we
              can&apos;t stand behind. What we&apos;ll do instead is show you the
              actual work &mdash; and turn up, quote honestly, and tidy up after
              ourselves.
            </p>
          </div>
        </div>
      </section>

      <section
        className="py-band bg-limestone-50"
        aria-labelledby="work-heading"
      >
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            id="work-heading"
            title="Real work, not stock photos"
            intro="The proof of a roofer is the roofs. These are our own jobs, photographed on site — damage, repairs and finished work across the kind of stone and brick housing you get around Pendle."
            align="between"
            action={
              <Link
                href="/gallery"
                className="text-brand-700 hover:text-brand-800 inline-flex items-center gap-2 font-semibold"
              >
                See our work &mdash; {jobCount} jobs
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            }
          />

          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {listedServices.map((service) => {
              const Icon = service.icon;
              return (
                <li key={service.id}>
                  {service.href ? (
                    <Link
                      href={service.href}
                      className="border-limestone-200 hover:border-brand-300 hover:bg-brand-50 ease-out-soft group flex min-h-14 items-center gap-3 rounded-lg border bg-white px-4 py-3 transition-colors duration-200"
                    >
                      <span className="bg-limestone-100 text-brand-700 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-ink-900 font-display font-extrabold">
                        {service.formalName}
                      </span>
                      <ArrowRightIcon className="text-brand-600 ease-out-soft ml-auto h-4 w-4 shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  ) : (
                    <div className="border-limestone-200 flex min-h-14 items-center gap-3 rounded-lg border bg-white px-4 py-3">
                      <span className="bg-limestone-100 text-brand-700 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-ink-900 font-display font-extrabold">
                        {service.formalName}
                      </span>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="py-band bg-white" aria-labelledby="height-heading">
        <div className="mx-auto max-w-3xl px-4">
          <SectionHeading
            id="height-heading"
            title="When a job needs proper access"
          />
          <div className="text-ink-700 space-y-4 text-lg">
            <p>
              Some jobs can&apos;t be done safely off a ladder. For those we
              offer operated cherry picker hire &mdash; we bring a truck-mounted
              cherry picker and a qualified operator, set it up, work it, and
              take it away again.
            </p>
            {/* Scoped exactly as on /cherry-picker-hire: the certification is the
                operator's, for that machine — not a general roofing
                accreditation, and the two must not be blurred. */}
            <p className="text-ink-500 text-base">
              The operator holds the relevant certification for the machine
              (IPAF/CSCS as applicable). That certification is for operating the
              cherry picker &mdash; it&apos;s not a general roofing accreditation,
              and we won&apos;t dress it up as one.
            </p>
          </div>
          <Link
            href="/cherry-picker-hire"
            className="text-brand-700 hover:text-brand-800 group mt-6 inline-flex items-center gap-2 font-semibold"
          >
            <CheckIcon className="text-moss-600 h-5 w-5" />
            About our cherry picker hire and day rates
            <ArrowRightIcon className="ease-out-soft h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </section>

      {/* The site's established promises, from the one component the homepage
          also uses, so they read identically and update in one place. */}
      <PromiseSection />

      <CtaBand
        title="Give your local Colne roofer a call"
        intro="Whatever the job — a slipped tile, a blocked gutter, or you're just not sure — get in touch for a free, honest look. No pressure, no job too small."
      />
    </>
  );
}
