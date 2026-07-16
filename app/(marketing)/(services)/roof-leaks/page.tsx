import {
  ServicePage,
  servicePageMetadata,
} from "@/components/services/servicePage";

/**
 * /roof-leaks — URL matches the live site, so existing links and bookmarks
 * still resolve. The (services) route group organises the four service pages
 * without putting "services" in the path; /services itself is the overview.
 */
export const metadata = servicePageMetadata("roof-leaks");

export default function Page() {
  return <ServicePage serviceId="roof-leaks" />;
}
