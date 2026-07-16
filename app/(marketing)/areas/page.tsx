import type { Metadata } from "next";
import Link from "next/link";
import { absoluteUrl } from "@/lib/design-tokens";
import {
  parishes,
  parishesByTier,
  tierLabels,
  homeTown,
  type Tier,
} from "@/data/parishes";
import { CtaBand } from "@/components/site/CtaBand";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRightIcon, MapPinIcon } from "@/components/ui/icons";

/**
 * The areas hub.
 *
 * Every town in data/parishes.ts is one click from here, which is the whole
 * requirement: 31 town pages that only the sitemap knows about are 31 orphans.
 * The footer and the homepage band both link here and both list Tier 1 only, so
 * this page is the single place the full geography exists.
 *
 * NOTE ON THE HEADINGS: the tiers are grouped but their mileage bands are NOT
 * printed, and that is deliberate rather than an oversight. The rebuild plan
 * labels the tiers "0–5 / 5–12 / 12–20 miles" and for about a third of the list
 * those numbers are simply wrong — Reedley is ~5 miles and sits in the "12–20"
 * tier; Skipton is 11 and sits in "5–12". The grouping is editorial and worth
 * keeping; the bands are an approximation that was never true, and a heading is
 * a claim. Each town prints its own real distance instead. See data/parishes.ts.
 */

const TIER_ORDER: Tier[] = [1, 2, 3, 4];

export const metadata: Metadata = {
  title: "Areas We Cover — Pendle, Craven & West Yorkshire",
  description: `The towns and villages we cover from our base in ${homeTown} — across Pendle, the West Craven villages, Ribble Valley and over the border into North and West Yorkshire.`,
  alternates: { canonical: "/areas" },
  openGraph: {
    title: "Areas We Cover | Trusted Roof Repairs",
    description: `Roof repairs across Pendle and the surrounding towns, from our base in ${homeTown}.`,
    url: absoluteUrl("/areas"),
  },
};

export default function AreasHubPage() {
  return (
    <>
      <section className="pt-band-sm pb-band-sm bg-limestone-50">
        <div className="mx-auto max-w-6xl px-4">
          <h1 className="text-display-sm">Areas We Cover</h1>
          <div className="rule-pitch mt-3 h-1 w-16 rounded-full" />
          <div className="text-ink-700 mt-6 max-w-2xl space-y-4 text-lg">
            <p>
              We&apos;re based in {homeTown} and work across Pendle, the West
              Craven villages, the Ribble Valley, and over the border into North
              and West Yorkshire. {parishes.length} towns and villages in all.
            </p>
            <p>
              If you&apos;re not sure whether we come out to you, ring and ask —
              the answer is usually yes.
            </p>
          </div>
        </div>
      </section>

      {TIER_ORDER.map((tier) => {
        const towns = parishesByTier(tier);
        if (towns.length === 0) return null;
        const label = tierLabels[tier];

        return (
          <section
            key={tier}
            className="even:bg-limestone-50 py-12 odd:bg-white"
            aria-labelledby={`tier-${tier}-heading`}
          >
            <div className="mx-auto max-w-6xl px-4">
              <SectionHeading
                id={`tier-${tier}-heading`}
                title={label.title}
                intro={label.intro}
              />

              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {towns.map((parish) => (
                  <li key={parish.slug}>
                    <Link
                      href={`/areas/${parish.slug}`}
                      className="border-limestone-200 hover:border-brand-300 hover:bg-brand-50 ease-out-soft group flex min-h-14 items-center gap-3 rounded-lg border bg-white px-4 py-3 transition-colors duration-200"
                    >
                      <MapPinIcon className="text-brand-600 h-5 w-5 shrink-0" />
                      <span className="text-ink-900 font-display font-extrabold">
                        {parish.name}
                      </span>
                      {/* The town's own real distance, rather than a band in the
                          heading that would be wrong for several of them. Colne
                          is 0 and "0 miles" reads like a bug, so it says what it
                          means. */}
                      <span className="text-ink-500 ml-auto text-xs">
                        {parish.distanceFromBaseMiles === 0
                          ? "our base"
                          : `${parish.distanceFromBaseMiles} mi`}
                      </span>
                      <ArrowRightIcon className="text-brand-600 ease-out-soft h-4 w-4 shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <CtaBand
        title="Not sure if we cover you?"
        intro="Ring and ask. If you're near enough we'll come and look; if you're not, we'll tell you straight rather than waste your time."
      />
    </>
  );
}
