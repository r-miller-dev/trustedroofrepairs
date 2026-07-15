"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { contact } from "@/lib/design-tokens";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { CloseIcon, MenuIcon, PhoneIcon } from "@/components/ui/icons";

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
 *
 * Everything except /services, / and /style-guide 404s until Prompts 4-6 land.
 */
const navItems = [
  { label: "Services", href: "/services" },
  { label: "Areas Covered", href: "/areas" },
  { label: "Gallery", href: "/gallery" },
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
            the business name wraps onto two lines while the nav keeps its width. */}
        <Link
          href="/"
          className="shrink-0 rounded-lg transition-opacity hover:opacity-90"
          aria-label="Trusted Roof Repairs — home"
        >
          <Logo taglineClassName="hidden xl:block" />
        </Link>

        {/* Eight items will not fit a phone. The live site wraps them into a
            six-line block that pushes the hero off-screen; this collapses. */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-4 xl:gap-5">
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
          {/* The phone number, prominent, as its own header element rather than
              only in the bar above — it is the primary conversion path for this
              audience, who will ring rather than fill anything in.
              xl and up only. Below that the nav's seven items plus the lockup
              already use the full width, and the sticky announcement bar carries
              the same number a few pixels above, so nothing is actually lost. */}
          <a
            href={contact.phoneHref}
            data-track="call"
            className="text-brand-800 hover:bg-brand-50 hidden items-center gap-2 rounded-lg px-2 py-1.5 font-bold whitespace-nowrap transition-colors xl:inline-flex"
          >
            <PhoneIcon className="h-4 w-4 shrink-0" />
            {contact.phoneDisplay}
          </a>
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
            className="text-ink-700 hover:bg-limestone-100 -mr-2 inline-flex h-11 w-11 items-center justify-center rounded-lg lg:hidden"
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
          className="border-limestone-200 border-t lg:hidden"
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
