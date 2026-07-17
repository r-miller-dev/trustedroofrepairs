import type { Metadata } from "next";
import {
  CherryPickerTownPage,
  cherryPickerTownMetadata,
  cherryPickerTownStaticParams,
} from "@/components/services/cherryPickerTownPage";

/**
 * /cherry-picker-hire/[town] — operated cherry picker hire in one town, generated
 * for every town in `parishes` (dynamicParams=false, so any other slug 404s).
 * See components/services/cherryPickerTownPage.tsx.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return cherryPickerTownStaticParams();
}

export function generateMetadata({
  params,
}: PageProps<"/cherry-picker-hire/[town]">): Promise<Metadata> {
  return cherryPickerTownMetadata(params);
}

export default function Page({
  params,
}: PageProps<"/cherry-picker-hire/[town]">) {
  return <CherryPickerTownPage params={params} />;
}
