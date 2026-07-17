/**
 * Design tokens for TypeScript consumers.
 *
 * Tailwind v4 is CSS-first, so `app/globals.css`'s `@theme` block is the real
 * config and the only source of the utility classes. This file mirrors the
 * values that non-CSS code needs — the `theme-color` meta tag, JSON-LD, OG
 * image generation, the favicon build script — so those never hardcode a hex.
 *
 * Keep the two files in sync. If you change a colour here, change it there.
 */

/** Brand blue. 900 and 600 are the live site's real colours, kept unchanged. */
export const brand = {
  50: "#eff6ff",
  100: "#dbeafe",
  200: "#bfdbfe",
  300: "#93c5fd",
  400: "#60a5fa",
  500: "#3b82f6",
  600: "#2563eb",
  700: "#1d4ed8",
  800: "#1e40af",
  900: "#1e3a8a",
  950: "#172554",
} as const;

export const limestone = {
  50: "#faf8f5",
  100: "#f4f1ec",
  200: "#e8e3db",
  300: "#d6cfc3",
} as const;

export const ink = {
  900: "#16233b",
  700: "#33415c",
  500: "#5b6a83",
  300: "#a8b6cc",
} as const;

/**
 * Service accent hues, each drawn from a real roofing material. Every value is
 * >= 4.5:1 against both white and limestone-50, so they are safe as icon or
 * text colour on either surface.
 */
export const accents = {
  moss: { 50: "#eef3ec", 100: "#dde8d9", 600: "#3f6b32" },
  clay: { 50: "#fbf2ec", 100: "#f6e3d6", 600: "#a8501f" },
  water: { 50: "#eaf4f8", 100: "#d3e9f1", 600: "#0e6f8e" },
  brick: { 50: "#fbefee", 100: "#f6dbd9", 600: "#a3302a" },
  graphite: { 50: "#f0f2f5", 100: "#e0e4ea", 600: "#4a5a70" },
  // Velux windows — timber frame. 6th accent, added when velux-windows became a
  // listed service. >= 4.5:1 on white (7.09:1) and limestone-50 (6.69:1), per
  // the note above; a warm brown, distinct at icon size from clay's terracotta.
  cedar: { 50: "#f3efe8", 100: "#e7ddcc", 600: "#6f5334" },
} as const;

export type AccentName = keyof typeof accents;

export const signal = {
  /** Button fill. Holds white text at 5.36:1; WhatsApp's real green does not. */
  whatsapp: "#127a4d",
  whatsappHover: "#0e6540",
  /** WhatsApp's actual brand green. Glyph-on-brand-900 only (5.22:1). */
  whatsappBright: "#25d366",
} as const;

/** Drives <meta name="theme-color">. Matches the live site's existing value. */
export const themeColor = brand[900];

/** Fills the badge on generated icons — see scripts/generate-favicons.ts. */
export const iconBackground = brand[900];
export const iconForeground = limestone[50];

export const fontFamily = {
  /** Body and UI. */
  sans: "Lexend",
  /** Headings only. */
  display: "Archivo",
} as const;

export const radius = {
  xs: "0.25rem",
  sm: "0.375rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
  "2xl": "1.25rem",
} as const;

/** Business constants that the header, footer and schema all need to agree on. */
export const contact = {
  phoneDisplay: "07486 534895",
  phoneHref: "tel:+447486534895",
  whatsappHref: "https://wa.me/447486534895",
  /**
   * Inbox for the contact form and the "Email Us" link. Still on the old domain,
   * confirmed by the client as live and receiving mail (2026-07-16). This is the
   * address the Web3Forms access key must be registered under, so form
   * notifications land in the same place a direct email would.
   */
  email: "info@trustedroofrepairscolne.co.uk",
  emailHref: "mailto:info@trustedroofrepairscolne.co.uk",
} as const;

/**
 * Canonical origin. Non-www, per §0 of the rebuild plan — the domain does not
 * change in the rebuild, so this is the live site's own origin.
 *
 * No trailing slash: everything composes it as `${siteUrl}${path}`, and a
 * trailing slash here silently produces `//gallery` in sitemap.xml and JSON-LD,
 * which neither Google nor a canonical tag treats as the same URL.
 *
 * Prompt 7 owns the wider SEO infrastructure and should set `metadataBase` in
 * app/layout.tsx from this, so per-page metadata can use relative URLs.
 */
export const siteUrl = "https://trustedroofrepairs.uk";

/** Absolute URL for a site-relative path. For sitemap.xml and JSON-LD, which
 *  may not use relative URLs. */
export const absoluteUrl = (path: string) => `${siteUrl}${path}`;
