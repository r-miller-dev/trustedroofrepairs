import type { Metadata } from "next";
import {
  TownServicePage,
  townServiceMetadata,
  townServiceStaticParams,
} from "@/components/services/townServicePage";

/**
 * /chimney-repairs/[town] — the service scoped to one town, generated for every town in
 * `parishes` (dynamicParams=false, so any other slug 404s).
 * See components/services/townServicePage.tsx.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return townServiceStaticParams();
}

export function generateMetadata({
  params,
}: PageProps<"/chimney-repairs/[town]">): Promise<Metadata> {
  return townServiceMetadata("chimney-repairs", params);
}

export default function Page({ params }: PageProps<"/chimney-repairs/[town]">) {
  return <TownServicePage serviceId="chimney-repairs" params={params} />;
}
