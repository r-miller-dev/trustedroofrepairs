import Link from "next/link";
import { parishesByTier } from "@/data/parishes";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRightIcon, MapPinIcon } from "@/components/ui/icons";

/**
 * Areas band.
 *
 * Deliberately lighter-weight than the services grid directly above it: chips,
 * not cards. Two full card grids back to back read as one long undifferentiated
 * scroll, and these are navigational links rather than propositions — the town
 * name is the whole message.
 *
 * The live site hard-codes three towns here and links to /locations/. This
 * renders Tier 1 from data/parishes.ts, so this band and the footer cannot
 * disagree about where the business works.
 *
 * Tier 1 rather than all 31: this is a teaser on the homepage, and the six towns
 * on the doorstep are the honest answer to "do you come to me?" for most of the
 * traffic. The full geography is one click away on /areas, which the heading's
 * own "View all areas" link already points at.
 */
export function AreasTeaser() {
  return (
    <section className="py-band bg-white" aria-labelledby="areas-heading">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          id="areas-heading"
          title="Areas We Cover"
          intro="Based in Colne, working across Pendle. If you are not sure whether we come out to you, ring and ask — the answer is usually yes."
          align="between"
          action={
            <Link
              href="/areas"
              className="text-brand-700 hover:text-brand-800 group inline-flex shrink-0 items-center gap-2 font-semibold"
            >
              View all areas
              <ArrowRightIcon className="ease-out-soft h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          }
        />

        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {parishesByTier(1).map((parish) => (
            <li key={parish.slug}>
              <Link
                href={`/areas/${parish.slug}`}
                className="border-limestone-200 hover:border-brand-300 hover:bg-brand-50 ease-out-soft group flex min-h-14 items-center gap-3 rounded-lg border bg-white px-4 py-3 transition-colors duration-200"
              >
                <MapPinIcon className="text-brand-600 h-5 w-5 shrink-0" />
                <span className="text-ink-900 font-display font-extrabold">
                  {parish.name}
                </span>
                {/* Only the towns the live site recorded a postcode for have
                    one. Rendering an empty span would leave a gap that reads as
                    a missing value; guessing an outward code on the band whose
                    job is proving local knowledge is worse. */}
                {parish.postcode && (
                  <span className="text-ink-500 font-mono text-xs">
                    {parish.postcode}
                  </span>
                )}
                <ArrowRightIcon className="text-brand-600 ease-out-soft ml-auto h-4 w-4 shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
