import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/design-tokens";
import { galleryJobs } from "@/data/gallery";
import { parishes } from "@/data/parishes";
import { listedServices, services } from "@/data/services";

/**
 * SCOPE — this is not the finished sitemap.
 *
 * Prompt 7 owns the SEO infrastructure (this, robots.ts, the JSON-LD spine) and
 * should take this over. It exists early because Prompt 3c needs the gallery in
 * it, and a sitemap listing only pages that exist is more useful than none.
 *
 * It therefore lists exactly the routes that are built today: the homepage, the
 * gallery, the services, the areas, /contact, and now /reviews, /faq and /about
 * — the three nav items that used to 404. Submitting a 404 to Google is worse
 * than omitting it, so the rule stands: add each route here only once its page
 * exists. /reviews is included despite showing placeholder testimonials because
 * the page carries the on-page notice and, crucially, emits NO Review or
 * AggregateRating JSON-LD (see the page and CLAUDE.md); it is an honest page, so
 * it is honestly indexable.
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

  /**
   * Every service with a page of its own — which is `href !== null`, not
   * `listed`. Those came apart at Prompt CP1: cherry-picker-hire is `listed:
   * false` (it is plant hire, so it stays out of the roofing services grid,
   * footer and /services) but it has a real page and its own nav item, and it
   * belongs in the sitemap. Filtering on `listed` would silently omit it.
   *
   * Health checks now have their own page (/health-checks) and a real href, so
   * the guard includes them — as it should, the page exists. They were `href:
   * null` and excluded until that page was built.
   *
   * The invariant this now leans on: **every service with an href has a page.**
   * That was false until CP1 — the cherry-picker href was a forward reference to
   * a route nobody had built. Adding another forward-reference href would put a
   * 404 in the sitemap, which is worse than omitting the URL entirely.
   */
  const servicePages: MetadataRoute.Sitemap = services
    .filter((service) => service.href !== null)
    .map((service) => ({
      url: absoluteUrl(service.href as string),
      changeFrequency: "monthly",
      priority: 0.9,
    }));

  /**
   * Every town page. These are generated from the same array `generateStaticParams`
   * reads, so the sitemap cannot list a town page that does not exist, or miss
   * one that does.
   *
   * Priority is not tiered. It is tempting to rank Colne above Cullingworth, but
   * `priority` is relative within the sitemap and Google has said for years that
   * it largely ignores it; encoding the tier here would be a fiction that also
   * happens to be pointless. The hub links them all and that is the real signal.
   */
  const areaPages: MetadataRoute.Sitemap = parishes.map((parish) => ({
    url: absoluteUrl(`/areas/${parish.slug}`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  /**
   * The town-scoped service pages: /{service}/{town}, one per listed service per
   * town — but only for the Tier 1–2 towns.
   *
   * The cross product is over `listedServices`, NOT `services`, because only the
   * listed services have a /[town] route. cherry-picker-hire has an href but no
   * town route, so listing it here would put 31 real 404s in the sitemap —
   * exactly what the servicePages guard above avoids for the base URLs. This is
   * the same invariant, one level down: a town-service URL exists only where both
   * the service is listed and the town is in `parishes`.
   *
   * TIER FILTER (audit C1). The Tier 3–4 town-service pages are noindexed and
   * canonicalised to their /areas/{town} page (see townServicePage.tsx), and a
   * noindexed URL does not belong in the sitemap — listing it there is a
   * contradictory signal. So the cross product runs over the Tier 1–2 towns only:
   * 6 listed services × 19 towns = 114 URLs, down from the full 6 × 31 = 186. The
   * dropped 72 stay reachable and crawlable via nav and cross-links; they are
   * simply not advertised here as index candidates. The pages that represent
   * those 12 further towns in search are their /areas/{town} hubs, which remain
   * listed in full via `areaPages` below.
   *
   * Priority sits below the base service pages (0.9) and the area hubs — these are
   * the long tail, valuable in aggregate but not the pages to push hardest.
   */
  const townServicePages: MetadataRoute.Sitemap = listedServices.flatMap(
    (service) =>
      service.href === null
        ? []
        : parishes
            .filter((parish) => parish.tier <= 2)
            .map((parish) => ({
              url: absoluteUrl(`${service.href}/${parish.slug}`),
              changeFrequency: "monthly" as const,
              priority: 0.6,
            })),
  );

  /**
   * The cherry-picker-hire town pages: /cherry-picker-hire/{town}, one per town in
   * `parishes` (the 31 pages generated by cherryPickerTownStaticParams). These sit
   * outside the roofing `listedServices` cross product above — cherry picker hire
   * is `listed: false` plant hire with its own bespoke component, not one of the
   * five roofing services — so they are enumerated separately from the same
   * `parishes` array, which keeps this list from listing a page that isn't
   * generated or missing one that is.
   */
  const cherryPickerTownPages: MetadataRoute.Sitemap = parishes.map(
    (parish) => ({
      url: absoluteUrl(`/cherry-picker-hire/${parish.slug}`),
      changeFrequency: "monthly",
      priority: 0.6,
    }),
  );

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
    // /contact is live (Prompt: contact form). /thank-you is deliberately absent
    // — it is noindex, and a noindex URL in the sitemap is a mixed signal.
    {
      url: absoluteUrl("/contact"),
      changeFrequency: "yearly",
      priority: 0.8,
    },
    // The three former nav orphans. /about and /faq are core informational
    // pages; /reviews is placeholder-only for now but honestly so (see the
    // SCOPE note above). None change often, so a low changeFrequency is honest.
    {
      url: absoluteUrl("/about"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/faq"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/reviews"),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    ...servicePages,
    ...townServicePages,
    ...cherryPickerTownPages,
    {
      url: absoluteUrl("/areas"),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...areaPages,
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
