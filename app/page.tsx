import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { AreasTeaser } from "@/components/home/AreasTeaser";
import { TrustSection } from "@/components/home/TrustSection";
import { PromiseSection } from "@/components/home/PromiseSection";
import { CtaBand } from "@/components/site/CtaBand";

/**
 * Homepage.
 *
 * Section order follows the live site, refining execution rather than
 * structure — with two departures, both specified in the Prompt 3 brief: Areas
 * now sits above the Trust band (the live site buries it below the
 * testimonials), and the blog teaser is gone, along with Blog in the nav.
 *
 * Band rhythm, which is the thing holding the scroll together:
 *   hero        limestone-50  (body ground)
 *   services    limestone-100 (so the white cards have something to sit on)
 *   areas       white
 *   trust       limestone-50
 *   promise     brand-900     <- the only dark band, immediately before the ask
 *   cta         brand-600
 *   footer      brand-950
 * Light, light, white, light, then a hard turn into dark for the close.
 *
 * Header, announcement bar and footer come from app/layout.tsx — every page
 * needs them, so they are not repeated here.
 */
export const metadata = buildMetadata({
  title: "Roof Repairs Colne | Small Roof Jobs & Gutter Cleaning",
  description:
    "Friendly, local roof repairs in Colne. We do the small jobs big companies won't: gutter cleaning, slipped tiles, and small leaks. Free advice, no obligation.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <AreasTeaser />
      <TrustSection />
      <PromiseSection />
      <CtaBand />
    </>
  );
}
