# Trusted Roof Repairs SEO Playbook

This file documents the SEO system built into this static Netlify site and the ongoing actions needed to grow rankings.

## What runs automatically on deploy

`npm run build` runs `scripts/prepare-site.js`, which:

- Generates and updates shared header/footer partials
- Generates blog index and blog post pages
- Generates location index and town pages
- Normalizes legacy pages to include:
  - canonical tags
  - robots meta directives
  - Open Graph image
  - preconnect hints for font hosts
  - breadcrumb schema
  - lazy-loading + async decoding image attributes
  - internal SEO hub section for stronger crawl paths
- Rewrites old domain/phone values to current canonical values
- Regenerates `sitemap.xml`
- Regenerates `robots.txt`

## Tracking setup

Tracking is injected globally through:

- `analytics-config.js` (contains GA4 property ID)
- `analytics.js`

Tracked events:

- `contact` (`method=phone|whatsapp`)
- `click_call`
- `click_whatsapp`
- `click_email`
- `click_cta`
- `click_outbound`
- `form_submit`
- `generate_lead` (on `/thank-you.html`)
- `lead_submitted_confirmation`
- `scroll_depth`

## GA4 admin actions (manual)

In GA4 Admin, mark these as Key Events:

- `generate_lead`
- `click_call`
- `click_whatsapp`

Optional but useful:

- `lead_submitted_confirmation`

## Netlify technical SEO assets

- `_redirects`: canonical and legacy URL redirects
- `_headers`: security headers + noindex guards for utility pages + image cache headers

## Growth tasks to do weekly

1. Publish 1 new local service blog post/week targeting one long-tail query.
2. Add 2-4 internal links from older pages to new post within first 24h.
3. Add 1 new town/location variant page every 2-3 weeks where relevant.
4. Request 2-5 new Google Business Profile reviews/week with keyword-rich service mentions.
5. Check Search Console for:
   - indexing errors
   - low-CTR queries with high impressions (rewrite titles/meta)
   - pages losing clicks week-over-week

## Critical off-page work (not code)

1. Set and optimize Google Business Profile categories and services.
2. Build citations with consistent NAP (phone, name, coverage area).
3. Acquire local backlinks:
   - local suppliers
   - local directories
   - local sponsorship pages
   - local community news mentions
4. Add before/after project pages monthly to strengthen E-E-A-T signals.

## Conversion work

1. Monitor highest-converting pages in GA4.
2. Test CTA phrasing by page intent (call now vs send photo).
3. Keep click-to-call above the fold on all service/location pages.

