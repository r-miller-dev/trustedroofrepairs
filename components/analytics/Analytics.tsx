"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { GA4_ID, trackEvent } from "@/lib/analytics";

/**
 * Site-wide GA4. Mounted once in the root layout.
 *
 * Two responsibilities, both carried over verbatim in behaviour from
 * `reference/analytics.js`:
 *
 * 1. Load gtag and configure the property (the two <Script> tags below).
 * 2. Delegate the same interaction events the old site tracked — tel:/wa.me/
 *    mailto:/data-track/outbound clicks, form submits, and 50%/90% scroll depth.
 *
 * The click and submit handlers are attached to `document`, so every CTA on
 * every page is covered without each button opting in — the site's existing
 * `data-track="call"` / `data-track="whatsapp"` anchors are picked up by the
 * href checks, exactly as they were on the live site.
 *
 * The effect is keyed on `pathname`: on each client-side navigation the old
 * listeners are torn down and re-armed, which is what re-sends `page_view` and
 * resets the once-per-page scroll-depth flags. On a multi-page site a full load
 * did this for free; here it has to be done by hand or the MPA→SPA switch would
 * quietly under-count.
 */
export function Analytics() {
  const pathname = usePathname();
  // gtag's own config call sends the first page_view; skip the initial effect
  // run so the landing page is not counted twice.
  const initialised = useRef(false);

  useEffect(() => {
    if (!initialised.current) {
      initialised.current = true;
    } else {
      trackEvent("page_view", {
        page_path: pathname,
        page_location: window.location.href,
        page_title: document.title,
      });
    }

    const handleClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest?.("a");
      if (!link) return;

      const href = link.getAttribute("href") || "";
      const text = (link.textContent || "").trim().slice(0, 120);
      const page_path = location.pathname;

      if (href.startsWith("tel:")) {
        const phone_number = href.replace("tel:", "");
        trackEvent("contact", {
          method: "phone",
          phone_number,
          link_text: text,
          page_path,
        });
        trackEvent("click_call", { phone_number, link_text: text, page_path });
        return;
      }

      if (href.includes("wa.me") || href.includes("whatsapp")) {
        trackEvent("contact", {
          method: "whatsapp",
          link_url: href,
          link_text: text,
          page_path,
        });
        trackEvent("click_whatsapp", {
          link_url: href,
          link_text: text,
          page_path,
        });
        return;
      }

      if (href.startsWith("mailto:")) {
        trackEvent("click_email", {
          email_address: href.replace("mailto:", ""),
          link_text: text,
          page_path,
        });
        return;
      }

      if (link.dataset.track === "cta") {
        trackEvent("click_cta", {
          link_url: href,
          link_text: text,
          page_path,
        });
        return;
      }

      try {
        const url = new URL(href, window.location.origin);
        if (url.origin !== window.location.origin) {
          trackEvent("click_outbound", {
            outbound_url: url.href,
            link_text: text,
            page_path,
          });
        }
      } catch {
        // Ignore malformed URLs.
      }
    };

    const handleSubmit = (event: SubmitEvent) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      trackEvent("form_submit", {
        form_id: form.id || "(no-id)",
        form_name: form.getAttribute("name") || "(no-name)",
        form_action: form.getAttribute("action") || "(no-action)",
        page_path: location.pathname,
      });
    };

    const trackedDepth: Record<number, boolean> = { 50: false, 90: false };
    const handleScroll = () => {
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;
      const percent = Math.round((window.scrollY / scrollHeight) * 100);
      for (const milestone of [50, 90]) {
        if (!trackedDepth[milestone] && percent >= milestone) {
          trackedDepth[milestone] = true;
          trackEvent("scroll_depth", {
            depth_percent: milestone,
            page_path: location.pathname,
          });
        }
      }
    };

    document.addEventListener("click", handleClick);
    document.addEventListener("submit", handleSubmit);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("submit", handleSubmit);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname]);

  if (!GA4_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = window.gtag || gtag;
          gtag('js', new Date());
          gtag('config', '${GA4_ID}', { anonymize_ip: true, allow_google_signals: true });
        `}
      </Script>
    </>
  );
}
