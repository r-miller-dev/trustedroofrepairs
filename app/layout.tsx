import type { Metadata, Viewport } from "next";
import { Archivo, Lexend } from "next/font/google";
import { siteUrl, themeColor } from "@/lib/design-tokens";
import { businessJsonLd, defaultShareImage, jsonLdScript } from "@/lib/seo";
import { AnnouncementBar } from "@/components/site/AnnouncementBar";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Analytics } from "@/components/analytics/Analytics";
import "./globals.css";

/**
 * Lexend for body and UI. Kept from the live site, and worth keeping: it is
 * drawn specifically to improve reading proficiency, which is the right bias for
 * a homeowner audience skewing older.
 */
const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Archivo for headings only. Lexend is friendly but soft, and goes limp at the
 * size a hero headline needs; Archivo has the weight and the slightly condensed,
 * signwritten build to carry "We Do The Small Roof Jobs That Big Companies
 * Won't" without tipping into corporate.
 *
 * next/font self-hosts both, so there is no runtime Google Fonts request — that
 * also removes a render-blocking third party the live site currently has.
 */
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

/**
 * `template` lets each page set only its own title. The homepage overrides with
 * a full title of its own, so it does not come out as "Roof Repairs Colne |
 * Trusted Roof Repairs | Trusted Roof Repairs".
 */
export const metadata: Metadata = {
  /**
   * Lets pages below give `alternates.canonical` and the OG image a relative
   * path and still emit an absolute URL. Without it Next writes the canonical
   * out verbatim, i.e. `<link rel="canonical" href="/gallery/foo">` — resolvable
   * by a browser, but a canonical is a cross-origin statement about identity and
   * a relative one is not worth the argument.
   *
   * Prompt 7 owns the rest of the SEO infrastructure and inherits this.
   */
  metadataBase: new URL(siteUrl),
  title: {
    default: "Trusted Roof Repairs | Colne's Specialist for Small Roof Repairs",
    template: "%s | Trusted Roof Repairs",
  },
  description: "Colne's Specialist for Small Roof Repairs",
  /**
   * Site-wide social defaults. Every page routes its metadata through
   * lib/seo.ts's `buildMetadata`, which sets a complete `openGraph`/`twitter`
   * block of its own (Next replaces rather than deep-merges `openGraph`, so a
   * page's block wins outright). These defaults are the safety net for anything
   * that doesn't — they give the site name, locale, default share image and
   * Twitter card type even to a page that only sets a bare title.
   */
  openGraph: {
    type: "website",
    siteName: "Trusted Roof Repairs",
    locale: "en_GB",
    url: "/",
    images: [defaultShareImage],
  },
  twitter: {
    card: "summary_large_image",
    images: [defaultShareImage.url],
  },
};

/** Matches the live site's existing theme-color. See lib/design-tokens.ts. */
export const viewport: Viewport = {
  themeColor,
};

/**
 * The announcement bar, header and footer live here rather than in a route
 * group layout: every public page carries all three, and the homepage is at
 * app/page.tsx (outside any group), so a group layout could not reach it.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${lexend.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        {/* The one LocalBusiness (RoofingContractor) node for the whole site,
            emitted on every page. Defined once in lib/seo.ts. Now carries the
            review + aggregateRating markup, live since the real reviews landed in
            RV1 (data/reviews.ts, gated on reviewsArePlaceholder). */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(businessJsonLd) }}
        />
        {/* Eight nav items and a sticky bar sit between the top of the page and
            the content on every route. Without this, a keyboard or switch user
            tabs through all of it before reaching the hero, every navigation. */}
        <a
          href="#main"
          className="focus-visible:bg-brand-600 sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-2 focus-visible:left-2 focus-visible:z-60 focus-visible:rounded-lg focus-visible:px-4 focus-visible:py-2 focus-visible:font-semibold focus-visible:text-white"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
