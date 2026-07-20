/**
 * GA4 tracking, ported from the live site's `reference/analytics.js`.
 *
 * The event vocabulary is deliberately identical to the old site's, so the
 * existing GA4 property keeps receiving the same events it already has reports,
 * audiences and conversions built on:
 *
 *   contact (method: phone|whatsapp), click_call, click_whatsapp, click_email,
 *   click_cta, click_outbound, form_submit, scroll_depth (50/90),
 *   generate_lead, lead_submitted_confirmation, page_view.
 *
 * What changed is only the plumbing. The old site was multi-page, so every
 * navigation was a full document load and gtag re-ran from scratch; this build
 * is a single-page app, so `components/analytics/Analytics.tsx` re-sends
 * `page_view` and re-arms the scroll-depth flags on each client-side route
 * change. Without that the switch to Next would silently under-report both.
 *
 * The property ID lives in `NEXT_PUBLIC_GA4_ID` rather than being hardcoded (the
 * real value is public — it ships in the client bundle — so it is committed in
 * `.env.example`). When it is unset, `Analytics.tsx` renders no gtag scripts at
 * all, which keeps Vercel preview deploys out of the production property.
 */
export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export type EventParams = Record<string, string | number | boolean | undefined>;

/**
 * Fire a GA4 event. No-op on the server and when gtag has not loaded (e.g. an ad
 * blocker), mirroring the old `TRACKING_ENABLED` guard so a missing tag never
 * throws.
 */
export function trackEvent(name: string, params: EventParams = {}): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}
