"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

/**
 * Nav as specified for Prompt 3, which deliberately departs from the live
 * rendered header (Home, Services, Locations, Blog, Reviews, FAQ, About,
 * Contact):
 *
 * - "Home" is dropped. The logo is the home link, which is the convention every
 *   visitor already knows, and it buys back the width eight items need.
 * - "Blog" is dropped, and the homepage's blog teaser with it.
 * - "Gallery" is added, matching §9's route list.
 * - "Locations" becomes "Areas Covered", settling the label/slug mismatch Stage
 *   2 flagged — the label now says what the URL says.
 * - "Cherry Picker Hire" added by Prompt CP1 — the client wants it as a real,
 *   visible offering rather than a hidden landing page. See the width note below:
 *   it is the item that forced the desktop nav to xl.
 *
 * Every item now resolves: /areas landed with Prompt 5, and /reviews, /faq and
 * /about with Prompt 6. None of these hrefs 404 any longer.
 */
const navItems = [
  { label: "Services", href: "/services" },
  { label: "Areas Covered", href: "/areas" },
  { label: "Gallery", href: "/gallery" },
  { label: "Cherry Picker Hire", href: "/cherry-picker-hire" },
  { label: "Reviews", href: "/reviews" },
  { label: "FAQ", href: "/faq" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="border-limestone-200 border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 lg:py-4">
        {/* shrink-0: without it the lockup is the first thing flex squeezes, and
            the business name wraps onto two lines while the nav keeps its width.

            The tagline is gone from the header, not merely hidden at a
            breakpoint. This row is capped at max-w-6xl (1152px) at every viewport
            width, so "wider screen" never buys it back: the tagline is 293px of a
            1152px row, and with eight nav items there is no width at which both
            fit. It reads on the homepage hero and in the footer regardless. */}
        <Link
          href="/"
          className="shrink-0 rounded-lg transition-opacity hover:opacity-90"
          aria-label="Trusted Roof Repairs — home"
        >
          <Logo taglineClassName="hidden" />
        </Link>

        {/* Eight items will not fit a phone. The live site wraps them into a
            six-line block that pushes the hero off-screen; this collapses.

            xl (1280px), not lg (1024px), since CP1 added the eighth item. Eight
            items need ~688px of nav; at 1024px the row has ~540px for it once the
            logo and the CTA have taken theirs, so it overflowed by ~150px — no
            label shortening closes a gap that size. The cost is that 1024-1279px
            (iPad landscape, small laptops) now gets the mobile menu. That is the
            price of the eighth item, and it is a real trade, not a free one. */}
        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "relative py-2 text-sm font-semibold whitespace-nowrap transition-colors",
                    "after:bg-brand-600 after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:transition-transform after:duration-200 after:content-['']",
                    "hover:after:scale-x-100",
                    isActive(item.href)
                      ? "text-brand-800 after:scale-x-100"
                      : "text-ink-700 hover:text-brand-800",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* The phone number used to sit here at xl and up. It is gone, and the
              eighth nav item is only half the reason.

              The other half is that it never worked: at xl this row needed 1232px
              of a 1152px container, so from 1280px up the header overflowed its
              own container by 80px — misaligned against every section below it —
              and at exactly 1280px it clipped "Get a Quote" and gave the whole
              document a horizontal scrollbar. The Stage 3 fix (hide it below xl)
              treated the symptom at the narrow end and left the bug at the wide
              end, where nobody looked.

              Nothing is lost: the sticky announcement bar carries the same
              number, as a link, a few pixels above this on every route — which
              the original comment here already conceded. */}
          <Button
            href="/contact"
            size="sm"
            className="hidden whitespace-nowrap sm:inline-flex"
          >
            Get a Quote
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            // xl:hidden must track the nav's own xl breakpoint above. While the
            // nav was lg and this was lg they agreed by luck; the moment the nav
            // moved to xl this left 1024-1279px with no navigation whatsoever —
            // no bar, no menu button.
            className="text-ink-700 hover:bg-limestone-100 -mr-2 inline-flex h-11 w-11 items-center justify-center rounded-lg xl:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? (
              <CloseIcon className="h-6 w-6" />
            ) : (
              <MenuIcon className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-limestone-200 border-t xl:hidden"
        >
          <ul className="mx-auto max-w-6xl px-4 py-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "border-limestone-100 flex min-h-12 items-center border-b text-base font-semibold",
                    isActive(item.href) ? "text-brand-800" : "text-ink-700",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-3 pb-2 sm:hidden">
              <Button href="/contact" fullWidth onClick={() => setOpen(false)}>
                Get a Quote
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
