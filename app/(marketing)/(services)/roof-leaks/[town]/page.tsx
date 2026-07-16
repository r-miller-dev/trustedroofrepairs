import type { Metadata } from "next";
import {
  TownServicePage,
  townServiceMetadata,
  townServiceStaticParams,
} from "@/components/services/townServicePage";

/**
 * /roof-leaks/[town] — the service scoped to one town, generated for every town in
 * `parishes` (dynamicParams=false, so any other slug 404s).
 * See components/services/townServicePage.tsx.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return townServiceStaticParams();
}

export function generateMetadata({
  params,
}: PageProps<"/roof-leaks/[town]">): Promise<Metadata> {
  return townServiceMetadata("roof-leaks", params);
}

export default function Page({ params }: PageProps<"/roof-leaks/[town]">) {
  return <TownServicePage serviceId="roof-leaks" params={params} />;
}
