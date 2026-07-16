import type { Metadata } from "next";
import { absoluteUrl } from "@/lib/design-tokens";
import { services, type ListedService } from "@/data/services";
import { findServicePage } from "@/data/service-content";
import { ServicePageLayout } from "@/components/services/ServicePageLayout";

/**
 * Wires a service id to its registry entry and its copy, so each route file is
 * only the id plus the two exports Next needs to see at the top level.
 *
 * The route files are hand-written rather than a `[slug]` dynamic segment on
 * purpose. These four URLs are the live site's own — `/gutters`, not
 * `/services/gutters` — and they carry whatever ranking and backlinks the
 * business has. A dynamic segment would put every one of them behind a
 * generateStaticParams list that has to agree with data/services.ts to exist at
 * all; four explicit files cannot silently stop existing.
 */
export function resolveService(serviceId: string) {
  const service = services.find((entry) => entry.id === serviceId);
  const content = findServicePage(serviceId);

  // Both are a build-time failure rather than a 404: the id is written in this
  // repo, not received from a URL, so a miss is a typo and should never ship.
  if (!service) {
    throw new Error(`No service "${serviceId}" in data/services.ts`);
  }
  if (!service.listed) {
    throw new Error(
      `Service "${serviceId}" is unlisted and has no approved copy — see data/services.ts`,
    );
  }
  if (!content) {
    throw new Error(
      `No page copy for "${serviceId}" in data/service-content.ts`,
    );
  }
  if (!service.href) {
    throw new Error(
      `Service "${serviceId}" has no href to be canonical against`,
    );
  }

  return { service: service as ListedService, content, href: service.href };
}

export function servicePageMetadata(serviceId: string): Metadata {
  const { content, href } = resolveService(serviceId);

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: { canonical: href },
    openGraph: {
      title: `${content.metaTitle} | Trusted Roof Repairs`,
      description: content.metaDescription,
      url: absoluteUrl(href),
    },
  };
}

export function ServicePage({ serviceId }: { serviceId: string }) {
  const { service, content } = resolveService(serviceId);
  return <ServicePageLayout service={service} content={content} />;
}
