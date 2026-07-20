# Action Plan — Trusted Roof Repairs UK SEO

Ordered by priority. Effort: S = <1h, M = a few hours, L = a day+ / needs content decisions.

## Critical (do before pushing all 277 URLs live)

| # | Action | File(s) | Effort |
|---|---|---|---|
| C1 | **Decide indexation strategy for the 248 near-duplicate programmatic pages.** Either `noindex`/canonical-to-hub the lowest-value tiers (town×service with no town-matched photo) or expand per-town unique content past ~25%. Run through the `seo-programmatic` sub-skill. | `ServicePageLayout.tsx`, `data/service-content.ts`, `data/parishes.ts`, `app/(marketing)/areas/[slug]/page.tsx` | L |
| C2 | **Un-gate `Service` + `BreadcrumbList` JSON-LD** so base service pages emit it (currently `{town && …}`). | `components/services/ServicePageLayout.tsx` | S |
| C3 | **Fix the conflicting `@id` schema node** — child templates should reference `{ "@id": businessId }`, not redeclare name/phone/address with a different phone format. | `ServicePageLayout.tsx`, `app/(marketing)/areas/[slug]/page.tsx` | S |
| C4 | **Take down the live site's fabricated Trustpilot badge** (off-site; DMCC Act 2024 liability — most urgent overall). | live production site | — |

## High (within 1 week of launch)

| # | Action | File(s) | Effort |
|---|---|---|---|
| H1 | Add per-page `FAQPage` JSON-LD from existing `content.faqs` (fixes AI-citability on ~190 pages). | `ServicePageLayout.tsx` | S |
| H2 | Add security headers (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`); confirm HSTS/CSP at edge. | `next.config.ts` | S |
| H3 | Add an `<h1>` to `/services`. | `app/(marketing)/services/page.tsx` | S |
| H4 | Name the owner-operator on `/about` (real photo, verifiable experience only — no invented dates); add a `Person` entity; link `/reviews` out to GBP/Checkatrade. | `app/(marketing)/about/page.tsx`, `lib/seo.ts` | M |
| H5 | Verify hero `fetchpriority="high"` on a production build; set explicitly if missing. Re-profile CWV with GA4 ID set. | `components/home/Hero.tsx` | M |

## Medium (within 1 month)

| # | Action | File(s) | Effort |
|---|---|---|---|
| M1 | Add `BreadcrumbList` schema + visible breadcrumb UI to town-service and area pages. | `ServicePageLayout.tsx`, `areas/[slug]/page.tsx` | M |
| M2 | Ship `/llms.txt` (draft available); add named AI-crawler allow blocks to `robots.txt`. | `app/llms.txt/route.ts`, `app/robots.ts` | S |
| M3 | Add "also serving nearby towns" cross-links between sibling service×town pages; link service hubs down to their town variants. | `ServicePageLayout.tsx`, `components/services/servicePage.tsx` | M |
| M4 | Add IndexNow key file + deploy-time ping. | `public/`, deploy script | M |
| M5 | Claim/verify GBP: primary category "Roofing contractor", service areas = Tier 1–3 towns, no public address. | off-site | — |
| M6 | Establish review-solicitation cadence at launch. | off-site/process | — |

## Low (backlog)

| # | Action | File(s) | Effort |
|---|---|---|---|
| L1 | Trim ~40 titles >60 chars and 3 meta descriptions >185 chars. | metadata builders / `data/*` | M |
| L2 | Add `data-track="click_email"` to `/contact` mailto link. | `app/(marketing)/contact/page.tsx` | S |
| L3 | Expand top-intent FAQ answers toward ~140–160 words. | `data/service-content.ts` | M |
| L4 | Reconcile email domain vs site domain (or document). | `lib/design-tokens.ts` | S |
| L5 | Middleware redirect for mixed-case URLs; self-canonical on `/style-guide`; branded 404 title. | `middleware.ts`, `not-found.tsx` | S |
| L6 | Refresh `geo` to 5-decimal precision once real base address confirmed. | `lib/seo.ts` | S |
