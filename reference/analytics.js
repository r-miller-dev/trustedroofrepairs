(function () {
  var GA4_ID = window.TRUSTED_GA4_ID || 'G-XXXXXXXXXX';
  var TRACKING_ENABLED = GA4_ID && GA4_ID !== 'G-XXXXXXXXXX';

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;

  if (TRACKING_ENABLED) {
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA4_ID);
    document.head.appendChild(script);

    gtag('js', new Date());
    gtag('config', GA4_ID, {
      anonymize_ip: true,
      allow_google_signals: true
    });
  }

  function trackEvent(name, params) {
    if (!TRACKING_ENABLED || typeof window.gtag !== 'function') return;
    window.gtag('event', name, params || {});
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest('a');
    if (!link) return;

    var href = link.getAttribute('href') || '';
    var text = (link.textContent || '').trim().slice(0, 120);

    if (href.startsWith('tel:')) {
      trackEvent('contact', {
        method: 'phone',
        phone_number: href.replace('tel:', ''),
        link_text: text,
        page_path: location.pathname
      });
      trackEvent('click_call', {
        phone_number: href.replace('tel:', ''),
        link_text: text,
        page_path: location.pathname
      });
      return;
    }

    if (href.includes('wa.me') || href.includes('whatsapp')) {
      trackEvent('contact', {
        method: 'whatsapp',
        link_url: href,
        link_text: text,
        page_path: location.pathname
      });
      trackEvent('click_whatsapp', {
        link_url: href,
        link_text: text,
        page_path: location.pathname
      });
      return;
    }

    if (href.startsWith('mailto:')) {
      trackEvent('click_email', {
        email_address: href.replace('mailto:', ''),
        link_text: text,
        page_path: location.pathname
      });
      return;
    }

    if (link.dataset.track === 'cta') {
      trackEvent('click_cta', {
        link_url: href,
        link_text: text,
        page_path: location.pathname
      });
      return;
    }

    try {
      var url = new URL(href, window.location.origin);
      if (url.origin !== window.location.origin) {
        trackEvent('click_outbound', {
          outbound_url: url.href,
          link_text: text,
          page_path: location.pathname
        });
      }
    } catch (error) {
      // Ignore malformed URLs.
    }
  });

  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (!(form instanceof HTMLFormElement)) return;

    trackEvent('form_submit', {
      form_id: form.id || '(no-id)',
      form_name: form.getAttribute('name') || '(no-name)',
      form_action: form.getAttribute('action') || '(no-action)',
      page_path: location.pathname
    });
  });

  var trackedDepth = {
    50: false,
    90: false
  };

  window.addEventListener('scroll', function () {
    var scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollHeight <= 0) return;

    var percent = Math.round((window.scrollY / scrollHeight) * 100);
    [50, 90].forEach(function (milestone) {
      if (!trackedDepth[milestone] && percent >= milestone) {
        trackedDepth[milestone] = true;
        trackEvent('scroll_depth', {
          depth_percent: milestone,
          page_path: location.pathname
        });
      }
    });
  }, { passive: true });

  if (location.pathname === '/thank-you.html') {
    trackEvent('generate_lead', {
      page_path: location.pathname
    });
    trackEvent('lead_submitted_confirmation', {
      page_path: location.pathname
    });
  }
})();
