import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/design-tokens";

/**
 * robots.txt.
 *
 * Everything is crawlable except /style-guide, which is an internal design
 * reference, not a page for visitors — it is deliberately kept out of the
 * sitemap (see app/sitemap.ts) and would otherwise compete for the site's own
 * brand terms. This is the disallow the sitemap's SCOPE note asked Prompt 7 to
 * add.
 *
 * /thank-you is NOT disallowed here even though it's noindex: its `robots` meta
 * tag (index: false) does that job, and blocking the URL in robots.txt would
 * stop a crawler from ever reading that tag. It's simply absent from the
 * sitemap instead.
 *
 * The sitemap URL is absolute, as the protocol requires.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/style-guide",
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
