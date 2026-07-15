"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";

/**
 * Nav as confirmed from the live rendered header.
 *
 * "Locations" keeps the live site's label but points at /areas, the route the
 * rebuild plan settled on (§9). Label and slug disagreeing is intentional:
 * "Locations" is what the client's customers already see, /areas is the cleaner
 * URL. Worth confirming with Richard.
 */
const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Locations", href: "/areas" },
  { label: "Blog", href: "/blog" },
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
        <Link
          href="/"
          className="rounded-lg transition-opacity hover:opacity-90"
          aria-label="Trusted Roof Repairs — home"
        >
          <Logo />
        </Link>

        {/* Eight items will not fit a phone. The live site wraps them into a
            six-line block that pushes the hero off-screen; this collapses. */}
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-6">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "relative py-2 text-sm font-semibold transition-colors",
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

        <div className="flex items-center gap-2">
          <Button href="/contact" size="sm" className="hidden sm:inline-flex">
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
