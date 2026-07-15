import Link from "next/link";
import { locations } from "@/data/locations";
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
 * renders all six from data/locations.ts, so this band and the footer cannot
 * disagree about where the business works.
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
          {locations.map((location) => (
            <li key={location.slug}>
              <Link
                href={`/areas/${location.slug}`}
                className="border-limestone-200 hover:border-brand-300 hover:bg-brand-50 ease-out-soft group flex min-h-14 items-center gap-3 rounded-lg border bg-white px-4 py-3 transition-colors duration-200"
              >
                <MapPinIcon className="text-brand-600 h-5 w-5 shrink-0" />
                <span className="text-ink-900 font-display font-extrabold">
                  {location.name}
                </span>
                <span className="text-ink-500 font-mono text-xs">
                  {location.postcode}
                </span>
                <ArrowRightIcon className="text-brand-600 ease-out-soft ml-auto h-4 w-4 shrink-0 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
