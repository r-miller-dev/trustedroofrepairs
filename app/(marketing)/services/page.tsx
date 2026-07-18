import { buildMetadata } from "@/lib/seo";
import Link from "next/link";
import { listedServices } from "@/data/services";
import { findServicePage } from "@/data/service-content";
import { CtaBand } from "@/components/site/CtaBand";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/icons";

/**
 * /services — the overview.
 *
 * Reads `listedServices` — the six roofing services, each with its own page
 * (velux-windows the newest) — the same list the homepage grid and footer use.
 * An unlisted service — cherry-picker-hire today — cannot appear here by anyone
 * forgetting to filter.
 *
 * The per-service summaries are each page's own `offers` list, so this page and
 * the page it links to cannot drift apart: there is one copy of that sentence.
 */
export const metadata = buildMetadata({
  title: "Our Roofing Services in Colne | Gutters, Tiles & Leaks",
  description:
    "Explore our specialised local roofing services in Colne. We focus exclusively on small jobs: gutter cleaning, fixing slipped tiles, flat roof patches, and stopping small leaks. Free quotes.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <section className="pt-band pb-band-sm bg-limestone-50">
        <div className="mx-auto max-w-6xl px-4">
          {/* The hub's own H1. It was a SectionHeading (an <h2>) before, which
              left /services as the one indexed page with no <h1> at all — the
              "What we do best" band below is its first heading and is correctly
              an <h2>, so this restores the level it was missing rather than
              demoting anything. */}
          <div className="max-w-3xl">
            <h1 className="text-display-md">
              Our specialised roofing services
            </h1>
            <div className="rule-pitch mt-4 h-1 w-20 rounded-full" />
            <p className="text-ink-500 mt-4 max-w-2xl text-lg">
              We are Colne&apos;s experts in the little things. From clearing out
              stubborn gutter blockages to replacing blown slates, we provide
              fast, friendly, and affordable solutions for jobs the big
              companies ignore.
            </p>
          </div>
        </div>
      </section>

      <section className="py-band bg-white" aria-labelledby="what-heading">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-12 max-w-3xl">
            <h2 id="what-heading" className="text-display-sm">
              What we do best
            </h2>
            <div className="rule-pitch mt-3 h-1 w-16 rounded-full" />
            <p className="text-ink-700 mt-4 text-lg">
              A healthy roof protects your biggest asset. But you don&apos;t
              always need a complete, expensive re-roof. Often, all it takes is
              a bit of targeted maintenance. Explore our core services below,
              designed to keep your home watertight.
            </p>
          </div>

          <ul className="space-y-6">
            {listedServices.map((service) => {
              const content = findServicePage(service.id);
              const Icon = service.icon;

              return (
                <li key={service.id}>
                  <div className="border-limestone-200 rounded-xl border bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex items-start gap-4">
                      <span className="bg-limestone-100 text-brand-700 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg">
                        <Icon className="h-6 w-6" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <h3 className="text-ink-900 font-display text-xl font-extrabold">
                          {service.formalName}
                        </h3>
                        <p className="text-ink-700 mt-2">
                          {service.description}
                        </p>

                        {/* The service's own "what we do" list, where it has a
                            page. Health checks have no page and no such list, so
                            they simply show their description above. */}
                        {content && (
                          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                            {content.offers.items.map((item) => (
                              <li
                                key={item.title}
                                className="flex items-start gap-2.5"
                              >
                                <span className="text-moss-600 mt-1 shrink-0">
                                  <CheckIcon className="h-4 w-4" />
                                </span>
                                <span className="text-ink-700 text-sm">
                                  {item.title}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {service.href && (
                          <Link
                            href={service.href}
                            className="text-brand-700 hover:text-brand-800 group mt-5 inline-flex items-center gap-2 font-semibold"
                          >
                            View {service.title.toLowerCase()}
                            <ArrowRightIcon className="ease-out-soft h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CtaBand
        title="Not sure which one you need?"
        intro="Send us a photo and we'll tell you what it is and what it needs. No obligation, no hard sell."
      />
    </>
  );
}
