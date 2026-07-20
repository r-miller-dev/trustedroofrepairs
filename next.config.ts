import type { NextConfig } from "next";

/**
 * No `images.remotePatterns` (the successor to the deprecated `images.domains`):
 * every image the site renders through `next/image` is a local asset under
 * `public/`, migrated to optimised WebP in Stage 8. The only third-party URLs in
 * the app are the Google Maps iframes and the gtag script, neither of which is a
 * `next/image` source — so allow-listing a remote host would grant access
 * nothing uses.
 *
 * SECURITY HEADERS. Applied to every route (`/:path*`). These three are the ones
 * that belong in the app rather than at the edge, and cost nothing to send:
 *
 *   - X-Content-Type-Options: nosniff — stop the browser MIME-sniffing a
 *     response into a type it wasn't served as (the classic "text file executed
 *     as script" vector).
 *   - Referrer-Policy: strict-origin-when-cross-origin — send the full URL as
 *     referrer within our own origin, but only the bare origin to third parties
 *     (the Maps iframe, any outbound link), so query strings never leak off-site.
 *     This is also the modern browser default; setting it makes the guarantee
 *     explicit rather than dependent on the visitor's browser.
 *   - Permissions-Policy — deny this origin (and everything it embeds) camera,
 *     microphone and geolocation. The site asks for none of them; an empty
 *     allowlist means injected or embedded content can't either.
 *
 * HSTS and a Content-Security-Policy are deliberately NOT here. HSTS belongs at
 * the TLS-terminating edge (the host/CDN), which is what actually sees the
 * scheme; a real CSP has to be built against the Maps iframe and the gtag
 * inline/script sources and shipped in report-only first, so it is its own
 * task rather than a guessed one-liner that would break analytics on launch day.
 * Both are called out in the audit's H2 as edge/follow-up items.
 */
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
