"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import { Archivo, Lexend } from "next/font/google";
import "./globals.css";

/**
 * Last-resort error boundary for a failure in the root layout itself — the one
 * place a normal `error.tsx` cannot reach. Next replaces the root layout with
 * this file when active, so it must bring its own `<html>`/`<body>`, its own
 * global styles and its own fonts; nothing from `app/layout.tsx` is in scope.
 *
 * This should almost never render in production — the site is statically
 * generated — which is exactly why it is worth getting right: if it ever does,
 * a lost visitor still gets a branded, legible page and a way forward.
 *
 * Being a Client Component, it cannot export `metadata` (Next only reads that
 * from Server Components). The `noindex` and description are therefore emitted
 * as React `<title>`/`<meta>` elements, which Next 16 hoists into `<head>` —
 * belt-and-braces so a crawler that somehow hits this transient page treats it
 * the way it treats the 404, rather than indexing an error screen.
 */
const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    // No third-party reporter is wired up on this build; the browser console is
    // the only sink, and the digest is the handle that matches server logs.
    console.error(error);
  }, [error]);

  return (
    // global-error must include html and body tags.
    <html
      lang="en-GB"
      className={`${lexend.variable} ${archivo.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <title>Something went wrong | Trusted Roof Repairs</title>
        <meta name="robots" content="noindex" />
        <meta
          name="description"
          content="Something went wrong loading this page. Please try again, or head back to the Trusted Roof Repairs home page."
        />
        <main className="flex flex-1 items-center justify-center bg-limestone-50">
          <section className="pt-band pb-band mx-auto max-w-3xl px-4 text-center">
            <span className="text-brand-700 tracking-label inline-block text-sm font-semibold uppercase">
              Something went wrong
            </span>
            <h1 className="text-display-md mt-4">
              We hit a snag loading this page
            </h1>
            <div className="rule-pitch mx-auto mt-4 h-1 w-16 rounded-full" />
            <p className="text-ink-700 mx-auto mt-6 max-w-xl text-lg">
              Sorry about that — it&apos;s our end, not yours. Try again in a
              moment, or head back to the home page and pick up from there.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => unstable_retry()}
                className="bg-brand-600 hover:bg-brand-700 ease-out-soft inline-flex items-center justify-center rounded-lg px-6 py-3 text-lg font-semibold text-white transition-colors duration-200"
              >
                Try again
              </button>
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- deliberate hard navigation: the root layout has crashed, so a client-side <Link> would stay inside the broken app tree; a full page load is the reliable escape. */}
              <a
                href="/"
                className="text-brand-700 border-brand-200 hover:bg-brand-50 ease-out-soft inline-flex items-center justify-center rounded-lg border px-6 py-3 text-lg font-semibold transition-colors duration-200"
              >
                Back to home
              </a>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
