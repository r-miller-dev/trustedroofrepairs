import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { absoluteUrl } from "@/lib/design-tokens";
import { parishes, parishBySlug, homeTown, type Parish } from "@/data/parishes";
import { ServicePageLayout } from "@/components/services/ServicePageLayout";
import { resolveService } from "@/components/services/servicePage";

/**
 * Wires "this service, in this town" to the shared layout — the town counterpart
 * of servicePage.tsx. Each /{service}/[town] route file is then just its service
 * id plus the three exports Next needs (generateStaticParams, generateMetadata,
 * the default page), so the town URLs stay hand-registered per service exactly
 * as the base service URLs are.
 *
 * FULL SCOPE. The Preston pilot is signed off (template quality, extendedReach
 * tone and health-checks content all approved), so this now covers every town in
 * `parishes` — the single-source swap the pilot was built around. Each of the
 * five service routes calls `townServiceStaticParams`, so all 31 towns × 5
 * services = 155 pages are generated. Because `dynamicParams` is false on every
 * route, only these slugs exist; any other town still 404s, and the slug list
 * cannot drift from `parishes` because it IS `parishes`.
 */
export const townSlugs = parishes.map((parish) => parish.slug);

export function townServiceStaticParams() {
  return townSlugs.map((town) => ({ town }));
}

/**
 * Resolve a service id + town slug to everything the page needs, or 404.
 *
 * The service id is written in this repo, so resolveService throws on a miss (a
 * typo that must never ship). The town slug arrives from the URL, so an unknown
 * one is a notFound, not a throw — though with dynamicParams=false it can only be
 * a slug from `townSlugs`, which is derived from parishes here so the two lists
 * cannot drift apart silently.
 */
function resolveTownService(serviceId: string, townSlug: string) {
  const { service, content } = resolveService(serviceId);
  const parish = parishBySlug(townSlug);
  if (!parish) notFound();

  const href = `${service.href}/${parish.slug}`;
  return { service, content, parish, href };
}

export async function townServiceMetadata(
  serviceId: string,
  params: Promise<{ town: string }>,
): Promise<Metadata> {
  const { town } = await params;
  const { service, content, parish, href } = resolveTownService(
    serviceId,
    town,
  );

  // Unique per service+town. The title keeps the ranking phrase (service name +
  // town); the description carries the honesty the title cannot. An extendedReach
  // town's description makes NO claim that this specific service has been done
  // there — the only concrete claim is that projects have happened in the town,
  // which is true — while a local town gets the plain no-minimum offer.
  const title = `${service.formalName} in ${parish.name}`;
  const description =
    parish.copyTone === "extendedReach"
      ? `We've completed roofing projects in ${parish.name}, ${parish.county} — about ${parish.distanceFromBaseMiles} miles from our ${homeTown} base. Get in touch to discuss ${content.localNoun} on larger or planned jobs.`
      : `${service.formalName} in ${parish.name}, ${parish.county}. ${
          parish.distanceFromBaseMiles === 0
            ? `We're based right here in ${parish.name}.`
            : `About ${parish.distanceFromBaseMiles} miles from our ${homeTown} base.`
        } No job too small — call for a fast, free quote.`;

  return {
    title,
    description,
    alternates: { canonical: href },
    openGraph: {
      title: `${title} | Trusted Roof Repairs`,
      description,
      url: absoluteUrl(href),
    },
  };
}

export async function TownServicePage({
  serviceId,
  params,
}: {
  serviceId: string;
  params: Promise<{ town: string }>;
}) {
  const { town } = await params;
  const { service, content, parish, href } = resolveTownService(
    serviceId,
    town,
  );

  return (
    <ServicePageLayout
      service={service}
      content={content}
      town={{ parish, href } satisfies { parish: Parish; href: string }}
    />
  );
}
