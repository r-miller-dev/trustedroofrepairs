import type { Metadata } from "next";
import {
  TownServicePage,
  townServiceMetadata,
  townServiceStaticParams,
} from "@/components/services/townServicePage";

/**
 * /velux-windows/[town] — the service scoped to one town, generated for every
 * town in `parishes` (dynamicParams=false, so any other slug 404s). Reuses the
 * shared town-service template and the 31-town copyTone logic as-is, exactly like
 * the other roofing services — see components/services/townServicePage.tsx.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return townServiceStaticParams();
}

export function generateMetadata({
  params,
}: PageProps<"/velux-windows/[town]">): Promise<Metadata> {
  return townServiceMetadata("velux-windows", params);
}

export default function Page({ params }: PageProps<"/velux-windows/[town]">) {
  return <TownServicePage serviceId="velux-windows" params={params} />;
}
