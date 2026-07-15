import type { Metadata, Viewport } from "next";
import { Archivo, Lexend } from "next/font/google";
import { themeColor } from "@/lib/design-tokens";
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

export const metadata: Metadata = {
  title: "Trusted Roof Repairs",
  description: "Colne's Specialist for Small Roof Repairs",
};

/** Matches the live site's existing theme-color. See lib/design-tokens.ts. */
export const viewport: Viewport = {
  themeColor,
};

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
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
