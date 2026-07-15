# SEO Launch Checklist (Netlify + Google)

## 1) Netlify

- Confirm primary domain is set to `trustedroofrepairs.uk`.
- Confirm latest deploy ran with build command `npm run build`.
- In deploy logs, verify redirects and headers were processed.

## 2) Google Analytics 4

- Confirm live events in DebugView:
  - `contact`
  - `click_call`
  - `click_whatsapp`
  - `form_submit`
  - `generate_lead` (on `/thank-you.html`)
- Mark these as Key Events:
  - `generate_lead`
  - `click_call`
  - `click_whatsapp`

## 3) Google Search Console

- Verify both property types:
  - Domain property: `sc-domain:trustedroofrepairs.uk`
  - URL-prefix: `https://trustedroofrepairs.uk/`
- Submit sitemap: `https://trustedroofrepairs.uk/sitemap.xml`.
- Use URL Inspection on homepage + one service + one location + one blog page.

## 4) Google Business Profile alignment

- Match business name, phone, and service areas with website footer and schema.
- Add website URL and booking/contact method.
- Publish new photo updates weekly.

## 5) Ongoing cadence

- Add at least 1 blog post per week.
- Add/update 1 location page expansion every 2-3 weeks.
- Ask for 2-5 real customer reviews weekly.
- Monitor Search Console CTR and rewrite weak titles/meta monthly.
