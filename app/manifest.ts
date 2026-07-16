import type { MetadataRoute } from "next";
import { brand, limestone } from "@/lib/design-tokens";

/**
 * Web app manifest.
 *
 * The favicon set proper — favicon.ico, icon.svg, apple-icon.png — is wired by
 * Next's file conventions from the files in app/. This adds the last two pieces
 * of the Prompt 2 icon set that those conventions don't cover: the 192px and
 * 512px PWA icons and the maskable mark (in public/brand/), which browsers pull
 * from a manifest, not from `<link rel="icon">`. Without this they ship in the
 * repo but are never referenced.
 *
 * Colours come from the design tokens, so the install/splash chrome matches the
 * brand rather than hardcoding a hex here.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Trusted Roof Repairs",
    short_name: "Trusted Roof",
    description:
      "Colne's specialist for small roof repairs — leaks, gutters, slipped tiles and chimneys.",
    start_url: "/",
    display: "standalone",
    background_color: limestone[50],
    theme_color: brand[900],
    icons: [
      {
        src: "/brand/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/brand/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/brand/logo-mark-maskable.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
    ],
  };
}
