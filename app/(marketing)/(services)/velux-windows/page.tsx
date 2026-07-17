import {
  ServicePage,
  servicePageMetadata,
} from "@/components/services/servicePage";

/**
 * /velux-windows — Velux / roof window installation & repairs. A listed roofing
 * service shaped like the other five, so it reuses the shared ServicePage shell
 * and copy registry (data/service-content.ts) exactly as they do. The (services)
 * route group keeps "services" out of the path; /services itself is the overview.
 */
export const metadata = servicePageMetadata("velux-windows");

export default function Page() {
  return <ServicePage serviceId="velux-windows" />;
}
