import Link from "next/link";
import { contact } from "@/lib/design-tokens";
import { listedServices } from "@/data/services";
import { parishesByTier } from "@/data/parishes";
import { Logo } from "@/components/ui/Logo";
import { MapPinIcon, PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";

/**
 * Site footer.
 *
 * This also absorbs the live site's separate `data-seo-hub` band — the internal
 * linking block that sat above the footer listing Core Services / Service Areas
 * / Advice & Guides. That block is doing footer work while pretending to be a
 * section, and duplicating the real footer's links directly above it. One
 * footer, one set of links.
 *
 * Services and areas render from data/services.ts and data/parishes.ts, so the
 * footer cannot claim a service the site does not have a page for, or a town the
 * Areas band does not list. The live site hard-codes both and they have already
 * drifted (its footer lists four towns, its Areas band lists three, its
 * locations.json has six).
 *
 * Tier 1 only — six links, as before. data/parishes.ts holds 31 towns and a
 * footer that listed all of them would be a sitemap with a phone number at the
 * top of it. "View all areas" below goes to the hub, which is where the other
 * 25 live and where every one of them is one click from here.
 *
 * brand-950 rather than brand-900: the Promise band is already brand-900, and
 * the footer needs to read as the end of the page rather than another band.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-950 on-dark text-brand-100 mt-auto">
      <div className="py-band mx-auto max-w-6xl px-4">
        {/* Uneven columns: the lockup's name is nowrap and needs ~290px, which
            four equal columns of a max-w-6xl grid do not give it — it overflowed
            into Services. Contact gets a little extra for the service-area line. */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-8">
          <div>
            {/* No tagline here. The paragraph underneath is the same claim in
                better words, and stacking both says it twice. */}
            <Logo onDark showTagline={false} />
            <p className="text-brand-200 mt-5 max-w-xs text-sm">
              The small roof jobs big companies won&rsquo;t take on. Based in
              Colne, working across Pendle.
            </p>
          </div>

          <nav aria-labelledby="footer-services">
            <h2
              id="footer-services"
              className="text-limestone-50 mb-4 text-base"
            >
              Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {listedServices.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.href ?? "/services"}
                    className="hover:text-limestone-50 transition-colors"
                  >
                    {service.formalName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-areas">
            <h2 id="footer-areas" className="text-limestone-50 mb-4 text-base">
              Areas Covered
            </h2>
            <ul className="space-y-2.5 text-sm">
              {parishesByTier(1).map((parish) => (
                <li key={parish.slug}>
                  <Link
                    href={`/areas/${parish.slug}`}
                    className="hover:text-limestone-50 transition-colors"
                  >
                    Roof Repairs {parish.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/areas"
                  className="text-brand-200 hover:text-limestone-50 font-semibold transition-colors"
                >
                  View all areas
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-limestone-50 mb-4 text-base">Get in touch</h2>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href={contact.phoneHref}
                  data-track="call"
                  className="hover:text-limestone-50 inline-flex items-center gap-2.5 font-bold transition-colors"
                >
                  <PhoneIcon className="h-4 w-4 shrink-0" />
                  {contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsappHref}
                  data-track="whatsapp"
                  className="text-whatsapp-bright inline-flex items-center gap-2.5 font-bold transition-opacity hover:opacity-85"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  WhatsApp Us
                </a>
              </li>
              <li className="text-brand-200 flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0" />
                {/* No street address: the exact base address/postcode is still
                    an open TODO in the rebuild plan, and inventing one would
                    poison the LocalBusiness schema in Prompt 7. Service area
                    only until it is confirmed. */}
                <span>
                  Colne, Lancashire &mdash; covering Pendle and nearby
                </span>
              </li>
            </ul>

            <ul className="mt-6 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/contact"
                  className="hover:text-limestone-50 transition-colors"
                >
                  Contact &amp; quotes
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-limestone-50 transition-colors"
                >
                  About us
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="hover:text-limestone-50 transition-colors"
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-brand-800 text-brand-200 mt-12 flex flex-col gap-2 border-t pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Trusted Roof Repairs. All rights reserved.</p>
          <p>Colne&rsquo;s specialist for small roof repairs.</p>
        </div>
      </div>
    </footer>
  );
}
