"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Fires the lead conversion on the /thank-you route.
 *
 * On the live site this lived in `analytics.js` as a hard `location.pathname ===
 * '/thank-you.html'` check, because the Netlify form did a real POST that landed
 * the browser on that page. The new form submits over fetch and then routes here
 * on success, so the conversion is tied to the route reaching the screen rather
 * than to a form's default navigation — but the two GA4 events, and their names,
 * are unchanged, so the existing `generate_lead` conversion keeps counting.
 */
export function LeadConversion() {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    const page_path = location.pathname;
    trackEvent("generate_lead", { page_path });
    trackEvent("lead_submitted_confirmation", { page_path });
  }, []);

  return null;
}
