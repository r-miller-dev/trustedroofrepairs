import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/icons";

/**
 * Root 404. Because this is `app/not-found.tsx` (not a segment-level one), Next
 * renders it for every unmatched URL across the whole site, wrapped in the root
 * layout — so the announcement bar, header and footer come for free and a lost
 * visitor still has the full nav to hand.
 *
 * No `metadata` export: Next does not read one from `not-found.js` (only from
 * `global-not-found.js`), and it already injects `<meta name="robots"
 * content="noindex">` on the 404 response, which is what actually matters here.
 * The title falls back to the layout's default. The page is not in the sitemap.
 *
 * The offered routes are deliberately the two the brief names — Home and Areas —
 * plus the two highest-intent paths for someone who mistyped a URL: the services
 * hub and the way to get in touch. No invented claims, nothing a real page
 * doesn't already say.
 */
const helpfulLinks = [
  { label: "Roofing services we cover", href: "/services" },
  { label: "Areas we work in", href: "/areas" },
  { label: "Get in touch for a free quote", href: "/contact" },
];

export default function NotFound() {
  return (
    <section className="pt-band pb-band bg-limestone-50">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <span className="text-brand-700 tracking-label inline-block text-sm font-semibold uppercase">
          Error 404
        </span>
        <p className="text-display-lg text-brand-700 font-display mt-4 font-extrabold">
          404
        </p>
        <h1 className="text-display-md mt-2">
          This page has slipped off the roof
        </h1>
        <div className="rule-pitch mx-auto mt-4 h-1 w-16 rounded-full" />
        <p className="text-ink-700 mx-auto mt-6 max-w-xl text-lg">
          We couldn&apos;t find the page you were after — it may have moved, or
          the address might have a typo in it. Let&apos;s get you back on solid
          ground.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/" size="lg">
            Back to home
          </Button>
          <Button href="/areas" size="lg" variant="ghost">
            Areas we cover
          </Button>
        </div>

        <div className="mt-12">
          <p className="text-ink-500 tracking-label text-sm font-semibold uppercase">
            Or try one of these
          </p>
          <ul className="mt-4 flex flex-col items-center gap-3">
            {helpfulLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-brand-700 hover:text-brand-800 group inline-flex items-center gap-2 font-semibold"
                >
                  {link.label}
                  <ArrowRightIcon className="ease-out-soft h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
