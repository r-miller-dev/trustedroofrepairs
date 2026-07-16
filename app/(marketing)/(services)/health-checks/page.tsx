import {
  ServicePage,
  servicePageMetadata,
} from "@/components/services/servicePage";

/**
 * /health-checks — the fifth service page. Unlike the other four it has no
 * live-site URL to preserve; the slug is new and matches the id in
 * data/services.ts, whose `href` now points here (it was `null` while this page
 * did not exist). Copy provenance is documented in data/service-content.ts.
 */
export const metadata = servicePageMetadata("health-checks");

export default function Page() {
  return <ServicePage serviceId="health-checks" />;
}
