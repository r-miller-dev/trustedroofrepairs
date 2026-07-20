# Full SEO Audit — Trusted Roof Repairs UK

**Target:** http://localhost:3000 (pre-launch Next.js 16 rebuild)
**Production domain:** https://trustedroofrepairs.uk
**Business type:** Local service-area business (SAB) — roofing contractor, Colne, Lancashire
**Date:** 2026-07-18
**Scope crawled:** 277 URLs (7 services × 31 towns = 217, plus 31 area pages, 14 core, 14 gallery)

---

## SEO Health Score: 69 / 100

| Category | Weight | Score | Weighted |
|---|---|---|---|
| Technical SEO | 22% | 78 | 17.2 |
| Content Quality | 23% | 48 | 11.0 |
| On-Page SEO | 20% | 80 | 16.0 |
| Schema / Structured Data | 10% | 68 | 6.8 |
| Performance (CWV) | 10% | 82* | 8.2 |
| AI Search Readiness | 10% | 58 | 5.8 |
| Images | 5% | 85 | 4.3 |
| **Total** | | | **69** |

\* Performance is a lab estimate against `next dev`; re-measure with `next build && next start` and CrUX field data post-launch.

**One-line verdict:** Technically honest and well-engineered, with unusually disciplined trust/compliance handling — but the score is dragged down by **248 near-duplicate programmatic pages** (thin content) and **weak expertise/authority signals** (no named person behind the business). Fix the content-scale problem before pushing all 277 URLs live.

---

## Top 5 Critical / Highest-Impact Issues

1. **Thin & duplicate programmatic content at scale (High).** The 217 service×town pages are ~93% word-for-word identical (only ~7% unique per town); the 31 area pages ~79% identical. All fall under content-depth floors. At 248 near-duplicate URLs this is textbook doorway-page shape that Google's helpful-content signals discount. *— content, local agents*
2. **Conflicting `RoofingContractor` schema under one `@id` (Critical, flagged independently by schema, GEO, and local agents).** The same `@id` (`/#business`) is redeclared on every town/area page with a *different phone format* (`07486 534895` vs `+447486534895`), missing postcode, and trailing-slash URL mismatch — schema-level NAP inconsistency across 155+ pages.
3. **Base service pages emit no `Service` or `BreadcrumbList` schema (Critical).** In `ServicePageLayout.tsx` the JSON-LD block is gated on `town` existing, so the 5–6 flagship head-term pages (`/gutters`, `/roof-leaks`, …) — the ones most likely to rank/earn links — carry only the sitewide node.
4. **Weak E-E-A-T: no named practitioner anywhere (High).** E-E-A-T ≈ 52/100. Trustworthiness is strong (78, honest schema, real reviews), but expertise (40) and authority (30) are low — the owner ("Richard Miller") appears only inside review quotes, never as a byline/bio. No `sameAs`, no social/GBP links, no `Person` entity.
5. **No security headers (High).** `next.config.ts` has no `headers()` — no `X-Content-Type-Options`, `Referrer-Policy`, or `Permissions-Policy` on any response.

## Top 5 Quick Wins (low effort, real impact)

1. **Add per-page `FAQPage` JSON-LD** in `ServicePageLayout.tsx` from the existing `content.faqs` array — fixes AI-citability on ~190 pages. *(data already exists)*
2. **Fix the schema `@id` conflict** — replace the redeclared node in `townServiceJsonLd` / area builder with `{ "@id": businessId }` only. Resolves #2 above in a few lines.
3. **Add an H1 to `/services`** — the services hub currently renders only `<h2>`s (no `<h1>`).
4. **Ship `/llms.txt`** (draft provided by GEO agent) and add named AI-crawler allow blocks to `robots.txt`.
5. **Add `data-track="click_email"`** to the `mailto:` link on `/contact` — email conversions are currently untracked despite the GA4 event existing.

---

## Technical SEO — 78/100

**Strong.** Self-referential canonicals correct per-URL (no programmatic duplicate-canonical trap); true SSR (full content in raw HTML, no CSR dependency); 277-URL sitemap matches live count exactly; `robots.txt` allows all except `/style-guide`; trailing slashes 308-redirect cleanly; mobile viewport present sitewide; hreflang correctly absent (single-locale en-GB); `lastModified` honestly omitted rather than faked.

- **High** — No security headers anywhere (`next.config.ts` is `{}`). Add `headers()` with `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`. Confirm HSTS/CSP at the hosting/edge layer pre-launch.
- **Medium** — No `BreadcrumbList` (schema *or* visible UI) on the 217 service×town + 31 area pages; only the 4 core pages have it.
- **Medium** — No IndexNow. For a 277-URL programmatic launch, a key file + ping gets long-tail pages into Bing faster.
- **Low** — Mixed-case URLs (`/GUTTERS`) hard-404 instead of redirecting; `/style-guide` lacks a self-canonical (noindexed, so low risk); 404 page falls back to the homepage title.

## Content Quality — 48/100  ← primary drag on the score

- **High** — Thin/duplicate programmatic set (measured): `/gutters/colne` vs `/gutters/nelson` = ~7% unique; `/areas/colne` vs `/areas/nelson` = ~21% unique. Service×town pages ~560 words (floor ~800); area pages ~255 words (floor ~500). Root cause: `ServicePageLayout.tsx` renders the entire substantive block verbatim from `data/service-content.ts`; only H1 + one ~50-word intro + CTA vary per town.
  - **Fix options:** (a) `noindex` or canonical-to-hub the lowest-value tiers (Tier 3/4 town×service with no town-matched job photo) and keep `/areas/{town}` as the indexed local hub; and/or (b) expand the per-town unique block using the rich per-town metadata already in `data/parishes.ts` (landmarks, district, housing stock). Run the full indexation/canonicalization strategy through the `seo-programmatic` sub-skill.
- **Medium** — E-E-A-T expertise/authority gap: name the owner-operator on `/about` with a real photo and *verifiable* experience (do **not** invent a founding date/years — per CLAUDE.md §0/§2); link out to GBP/Checkatrade from `/reviews` for independent verification (currently zero outbound trust signals).
- **Low/Good** — AI-citation structure is good (clean H2 sectioning, native `<details>` FAQ, quotable declarative sentences). Reviews are genuinely dated and newest-first — a real freshness strength.

## On-Page SEO — 80/100

**Strong.** Across all 277 pages: **277 unique titles, 277 unique meta descriptions, 277 unique canonicals — zero duplicates, zero empties.** Templating is genuinely differentiated (per-town distance copy, tone-aware Tier-4 split), not name-swap-duplicated at the metadata level.

- **Medium** — `/services` hub has **no `<h1>`** (renders only `<h2>`s).
- **Low** — ~40 titles exceed ~60 chars and will truncate in SERPs (worst offenders are gallery pages and long-town-name cherry-picker/velux pages, up to 98 chars). Several meta descriptions run 185–190 chars (services, about, faq) and will truncate — cosmetic.
- **Low** — No visible breadcrumb UI on service/town/area pages (ties to the schema breadcrumb gap).

## Schema / Structured Data — 68/100

**Good coverage, honest gating** (`RoofingContractor` sitewide; `Review`/`AggregateRating` correctly gated on `reviewsArePlaceholder=false` and computed from the real array so they can't drift; `FAQPage` on `/faq`; `ContactPage`, `BreadcrumbList` on core pages; correct SAB address modelling with no fabricated street address; no deprecated types).

- **Critical** — Base service pages (`/gutters` etc.) emit only the sitewide node — no `Service`, no `BreadcrumbList`. Un-gate the JSON-LD in `ServicePageLayout.tsx` so it renders without a `town`.
- **Medium** — Duplicate/conflicting `@id` node (phone format, missing postcode, trailing-slash URL) — switch child templates to `{ "@id": businessId }` references.
- **Low** — No `BreadcrumbList` on town-service or area pages despite visible back-links.
- **Info (no action)** — `Review`/`AggregateRating` verified correct (won't produce self-serving star snippets — structural, not a defect). `FAQPage` on a commercial site is Google-rich-result-ineligible (Aug 2023) but valuable for AI/LLM citation — keep it, don't add more for Google's sake. Month-precision `datePublished` on two reviews is valid reduced-precision ISO 8601 and deliberate.

## Performance (CWV) — 82/100 (lab estimate)

Structurally clean: hero LCP is an optimized `next/image` WebP with `priority` and correct `sizes`; CLS ≈ 0 (explicit image dimensions, self-hosted `next/font` with `display:swap`); GA4 loads `afterInteractive` (non-blocking) and is env-gated; single delegated click listener → low structural INP risk; image optimizer caps at native resolution (no upscaling).

- **Medium (real, verify)** — Hero `priority` is **not** emitting `fetchpriority="high"` (Lighthouse `priorityHinted:false`; not in SSR HTML). Likely a Next 16 behavior change or dev-path quirk — verify against `next build && next start`; set `fetchPriority="high"` explicitly if still absent.
- **Medium (untested)** — GA4 didn't load this run (`NEXT_PUBLIC_GA4_ID` unset); re-profile INP with the real ID set before sign-off.
- **Info (dev artifacts — must re-test on prod build)** — TBT 470ms, 969 KiB weight, 342 KiB unused JS are all `next dev` (unminified + HMR) noise, not production figures.

## AI Search Readiness (GEO) — 58/100

Crawlers allowed by default (GPTBot/PerplexityBot/ClaudeBot/Google-Extended via wildcard); full SSR content readable without JS; honest reviews are quotable social proof.

- **High** — No `FAQPage` JSON-LD on the ~190 service/town pages (only the town-agnostic `/faq` has it) — the exact pages built to answer "who fixes slipped tiles in Colne" carry no machine-readable Q&A. Add it from existing `content.faqs`.
- **High (client dependency)** — No `sameAs` / social / GBP links anywhere. Add once GBP + socials are live (strongest documented correlate of AI citation).
- **Medium** — No `/llms.txt` (404). Ship the drafted version.
- **Low-Medium** — FAQ answers are terse (34–56 words vs ~140–160 optimum); expand the top-intent answer per page. No `Person`/founder entity or `dateModified` freshness signal.

## Images — 85/100

`next/image` everywhere (no raw `<img>` or CSS backgrounds); pre-optimized local WebP masters; `fill` + `loading="lazy"` + accurate `sizes` on gallery grids; explicit dimensions (CLS-safe); optimizer won't upscale. Only carry-over item is the hero `fetchpriority` note above.

---

## Compliance note (DMCC Act 2024) — PASS on the rebuild

The rebuild renders **no** Trustpilot-style badge, fabricated review count, or "20+ Years Experience" claim on any page (desktop or mobile); the hero is a genuine jobsite photo and testimonials are named/dated. This matches CLAUDE.md §1–2. **However**, CLAUDE.md §2 records that the *currently-live production site* still carries a fabricated Trustpilot "Excellent / 2,465 reviews" badge baked into its mobile hero image — that is a live legal-liability issue and its takedown is more urgent than any item in this audit.

---

## Off-site / client actions (cannot be assessed from localhost)

- Take down the live site's fabricated Trustpilot badge **now** (DMCC liability).
- Claim/verify GBP with **"Roofing contractor"** as primary category (#1 local ranking factor); set service areas to the Tier 1–3 "local" towns to mirror `areaServed`.
- Keep GBP as a no-public-address SAB listing until the base address is confirmed (open TODO).
- Submit exact NAP (`Trusted Roof Repairs`, `07486 534895`) to UK trade directories (Checkatrade, TrustATrader, Rated People) once live.
- Establish a review-solicitation cadence at launch (most recent review is ~8 months stale; avoids the review-velocity ranking cliff).
- Reconcile the email domain `trustedroofrepairscolne.co.uk` vs site domain `trustedroofrepairs.uk`, or document the intentional difference before it's baked into citations.

## Audit limitations

On-site only, against a pre-launch `next dev` instance. No live GBP, CrUX field data, backlink profile, live-SERP, or citation-graph data was available (no DataForSEO/Google API credentials this session). CWV numbers are lab/dev estimates. Re-run performance on a production build and with CrUX after launch.
