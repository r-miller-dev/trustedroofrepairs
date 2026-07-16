import type { Metadata } from "next";
import {
  TownServicePage,
  townServiceMetadata,
  townServiceStaticParams,
} from "@/components/services/townServicePage";

/**
 * /gutters/[town] — the service scoped to one town, generated for every town in
 * `parishes` via townServiceStaticParams. dynamicParams=false, so any slug not in
 * that list 404s. See components/services/townServicePage.tsx.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return townServiceStaticParams();
}

export function generateMetadata({
  params,
}: PageProps<"/gutters/[town]">): Promise<Metadata> {
  return townServiceMetadata("gutters", params);
}

export default function Page({ params }: PageProps<"/gutters/[town]">) {
  return <TownServicePage serviceId="gutters" params={params} />;
}
