import type { Metadata } from "next";
import {
  TownServicePage,
  townServiceMetadata,
  townServiceStaticParams,
} from "@/components/services/townServicePage";

/**
 * /broken-tiles/[town] — the service scoped to one town, generated for every town in
 * `parishes` (dynamicParams=false, so any other slug 404s).
 * See components/services/townServicePage.tsx.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return townServiceStaticParams();
}

export function generateMetadata({
  params,
}: PageProps<"/broken-tiles/[town]">): Promise<Metadata> {
  return townServiceMetadata("broken-tiles", params);
}

export default function Page({ params }: PageProps<"/broken-tiles/[town]">) {
  return <TownServicePage serviceId="broken-tiles" params={params} />;
}
