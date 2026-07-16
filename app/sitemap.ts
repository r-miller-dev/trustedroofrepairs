import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/design-tokens";
import { galleryJobs } from "@/data/gallery";
import { listedServices } from "@/data/services";

/**
 * SCOPE — this is not the finished sitemap.
 *
 * Prompt 7 owns the SEO infrastructure (this, robots.ts, the JSON-LD spine) and
 * should take this over. It exists early because Prompt 3c needs the gallery in
 * it, and a sitemap listing only pages that exist is more useful than none.
 *
 * It therefore lists exactly the routes that are built today: the homepage, the
 * gallery, and the services. /areas, /reviews, /faq, /about and /contact are in
 * the header nav but 404 until Prompts 5-6 land, and submitting a 404 to Google
 * is worse than omitting it — add each one here as its prompt builds it.
 *
 * /style-guide is deliberately absent and should be disallowed in robots.ts when
 * Prompt 7 writes it: it is an internal design reference, not a page for
 * visitors, and it would compete for the site's own brand terms.
 *
 * `lastModified` is deliberately omitted rather than set to `new Date()`. A
 * build-time now() would tell Google every page changed on every deploy, which
 * is both untrue and a good way to have the signal ignored. A real value would
 * have to come from git or the CMS; until then, saying nothing is the honest
 * option.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const galleryJobPages: MetadataRoute.Sitemap = galleryJobs.map((job) => ({
    url: absoluteUrl(`/gallery/${job.slug}`),
    changeFrequency: "yearly",
    priority: 0.5,
    // Image entries alongside the page URL, so the photos are discoverable as
    // images and not merely as page content. Absolute, as the protocol requires.
    images: job.images.map((image) => absoluteUrl(image.src)),
  }));

  // Only services with a page of their own. Health checks are described on
  // /services but have no URL to submit (`href: null`), and an unlisted service
  // has no page at all — `listedServices` plus the href guard covers both.
  const servicePages: MetadataRoute.Sitemap = listedServices
    .filter((service) => service.href !== null)
    .map((service) => ({
      url: absoluteUrl(service.href as string),
      changeFrequency: "monthly",
      priority: 0.9,
    }));

  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: absoluteUrl("/services"),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...servicePages,
    {
      url: absoluteUrl("/gallery"),
      changeFrequency: "monthly",
      priority: 0.8,
      // The hub's own tiles, so the covers are attached to the page that shows
      // them rather than only to the job pages.
      images: galleryJobs.map((job) => absoluteUrl(job.coverImage)),
    },
    ...galleryJobPages,
  ];
}
