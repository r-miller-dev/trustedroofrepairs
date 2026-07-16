import type { Metadata } from "next";
import {
  TownServicePage,
  townServiceMetadata,
  townServiceStaticParams,
} from "@/components/services/townServicePage";

/**
 * /health-checks/[town] — the service scoped to one town, generated for every town in
 * `parishes` (dynamicParams=false, so any other slug 404s).
 * See components/services/townServicePage.tsx.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return townServiceStaticParams();
}

export function generateMetadata({
  params,
}: PageProps<"/health-checks/[town]">): Promise<Metadata> {
  return townServiceMetadata("health-checks", params);
}

export default function Page({ params }: PageProps<"/health-checks/[town]">) {
  return <TownServicePage serviceId="health-checks" params={params} />;
}
