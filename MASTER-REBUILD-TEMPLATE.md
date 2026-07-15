# MASTER-REBUILD-TEMPLATE.md — Local Trades Website Rebuild Playbook

**Purpose:** Upload this single file into a new project chat to start a rebuild for
any local trades business (plumber, landscaper, chimney sweep, electrician,
guttering, roofer, etc.), on a new domain or as a same-domain migration. It's the
complete, self-contained methodology distilled from the ProFix Guttering rebuild —
nothing else needs to be attached for Claude to know how to proceed.

**How to use it:** paste/upload this file at the start of a new chat and say
something like *"Do the same rebuild process as this template for [business name /
domain]."* Claude should then run §0 (discovery) with you before writing any code,
fill in the placeholders in §10's prompts, then work through the numbered sections
in order, producing a live project log (a filled-in copy of this file, e.g.
`PROJECT-REBUILD-completesweep.md`) as it goes.

---

## Claude skills required for this process — load these, don't skip

| Skill | When it's used | Rule |
|---|---|---|
| **frontend-design skill** | §3 (Design System) — every rebuild, no exceptions | Load `/mnt/skills/public/frontend-design/SKILL.md` before writing any design tokens, component primitives, or page styling. Keeps the visual output from defaulting to generic "AI startup" blue-gradient look and keeps Claude Code's styling decisions consistent across the build. |
| **Nano Banana (image generation) skill** | §5 stage 9 (image gap-fill) only | Use **only** for non-photographic assets to fill genuine gaps: hero background textures, area-coverage map graphics, icon-style illustrations for a services grid. **Never** use it to generate or replace real jobsite/project photos — real photos are the trust signal for a trades business and always beat AI-generated ones. If a real photo gap can't be filled with an actual photo, it's a documented open TODO, not a generation job. |
| **docx / pptx / xlsx / pdf skills** (as applicable) | Only if the client wants a deliverable document (proposal, handover doc, town-list spreadsheet) — not part of the core web build | Load the relevant skill only when that specific deliverable is requested. |

---

## 0. Discovery questionnaire — fill this in before starting anything

**Business basics**
- Business name, trade category, founding date (real — never a placeholder)
- Phone number, email, physical base (town/postcode)
- Service radius and the general region it operates in

**Domain & existing web presence**
- **Rebuild/migration** (same domain, preserve SEO history) or **new build** (fresh
  domain)?
- Domain registrar; is DNS managed there or elsewhere?
- Does a Google Search Console property already exist? Domain-level or per-protocol?
- Canonical URL preference (www vs non-www)

**Existing brand assets — do not skip this**
- Does the current site have a **logo**? If yes: fetch it and reuse it as-is (do not
  regenerate one unless the client explicitly asks for a new one).
- What **colors** does the current site/logo actually use? Extract the real palette
  from the live site's CSS, screenshots, or the logo file rather than inventing one.
  This is the seed for the new design tokens.
- Any existing tagline, brand voice, or fonts worth preserving?
- If there is **no** existing site or logo (true new build), this becomes a
  from-scratch brand direction exercise — see §3.

**Services** — full real list offered (don't assume it matches any previous
rebuild's count).

**Reviews / social proof**
- Where do genuine reviews currently live (Google Business Profile, Facebook, etc.)?
- Confirm: **no fabricated reviews or ratings, ever** (see §11).

**Geography for local SEO**
- Correct source for parish/town-tier data in this region (Wikipedia's civil
  parishes list worked for Lancashire — a different region needs its own
  administrative-unit source).
- Confirm tiering distances for this business (don't assume ProFix's ~0–15 / 15–30 /
  30–45 miles applies).

**No-CMS assumption (carry forward unless told otherwise)**
ProFix's build assumed a fully custom-coded site with no CMS, since service and
town-page content doesn't change often and a CMS adds unneeded complexity for a
business this size. If the client wants to edit content themselves later, a
headless CMS (e.g. Sanity) or a Markdown/MDX content folder can be bolted on
afterward without a full rebuild — flag this as an option during discovery rather
than assuming it's needed.

---

## 1. Context (fill in per-project)

- **Old site (if migrating):** URL, platform, rough age/state.
- **Why replaced:** typically — local SEO requires many near-identical town/area
  pages, cheaper and faster to generate from one template + one data file than to
  hand-build in a CMS.
- **The non-negotiable SEO constraint (migrations only):** rebuild on the **same
  domain**. Keep the existing GSC property and history intact, preserve rankings
  through the HTTP→HTTPS cutover, and map old URLs to new ones (redirects, not
  404s). For a true new build, this constraint doesn't apply — note that explicitly.

## 2. Tech stack (fixed, does not change per project)

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 15 (App Router) + TypeScript** | Best fit for 150–200+ near-identical local SEO pages generated from one template + one data file. Static generation = fast pages, low hosting cost. |
| Styling | **Tailwind CSS v4** + a small set of shared components | Pairs directly with Claude's **frontend-design skill**; fast to theme, easy for Claude Code to keep consistent. |
| Content for town pages | A single TypeScript data file (`data/parishes.ts` or equivalent) — one object per parish/town, one dynamic route template | Add a new town by adding one line of data, not a new page. |
| Forms | **Web3Forms** (or Formspree), free tier, no backend | No server/database required for a simple contact form. |
| Images | `next/image`, migrated originals from the old site + **Nano Banana skill** for genuine non-photographic gaps only | Keeps real project photos (trust signal) while filling gaps honestly. |
| SEO | Next.js Metadata API per page + `app/sitemap.ts` + `app/robots.ts` + JSON-LD (`LocalBusiness`/trade-specific subtype + `Service` schema) | Structured, scalable, required for local pack visibility. |
| Analytics | Vercel Analytics + Google Search Console (existing property if migrating) + GA4 (optional) | GSC is already verified on the old domain for migrations — keep it, just re-verify HTTPS. |
| Version control | **GitHub** (private repo), remote connected **early** | ProFix's biggest late-stage blocker was leaving this until deployment — don't repeat it. |
| Hosting | **Vercel** | Automatic HTTPS, previews per PR, easy custom domain. |
| Dev environment | **VS Code + Claude Code extension** | Sequential prompts, review-gated at each stage. |

## 3. Design system — must be generated fresh per project, never reused verbatim

**Load the frontend-design skill before this section.** ProFix's iron-charcoal +
safety-amber direction was chosen *for a guttering/roofing trade* — it is not a
default to carry over to a plumber, landscaper, or sweep.

1. **If existing brand assets exist** (per §0): extract the real colors in use on
   the current site/logo. Build the new palette *around* those real colors — reuse
   the existing logo file directly, don't regenerate one.
2. **If no existing brand assets exist**: generate 2–3 candidate colour directions
   suited to the trade category (landscaper → greens/earth tones, plumber →
   blues/steel, sweep → soot-black/warm-flame accents) rather than defaulting to
   guttering's iron/amber pairing.
3. Pick one direction, document *why*, mirror it into `lib/design-tokens.ts` ↔
   `app/globals.css` `@theme`.
4. Typography/spacing/radius/shadows: same mechanical pattern as ProFix, fonts
   suited to the trade's tone.
5. Component primitives (`Button`, `Card`, `Icon`) in `components/ui`, composed into
   `components/layout` (`SiteHeader`, `SiteFooter`, `Logo`, `ContactForm`,
   `ServicePageLayout`).
6. `/style-guide` page, excluded from sitemap and disallowed in robots, for client
   review before real pages are built.

## 4. Core pages (fixed shape, per-project content)

- **Homepage** — hero, trust points, services grid, area links.
- **Service pages** — one index plus one page per real service, through a shared
  `ServicePageLayout`.
- **Contact** — `ContactForm` (Web3Forms), NAP from `lib/site.ts` (real values,
  never placeholders past review).
- **Gallery, Reviews, About** — real photos, real reviews (or an honest note if
  unavailable), real founding story.

## 5. Image pipeline

**Governing rules:** prefer real photos; never force a bad match; never claim a
location without manifest evidence; keep staging folders until sign-off; log every
stage to `docs/`.

**The 10 stages:** Scrape (capture source page URL per image) → Inventory → Dedupe
→ Quality sort → Subject sort → Location match (only where source page evidence
exists) → Service match → Gap analysis (list explicitly) → Fill decision (real
photo from client, or Nano Banana **only** for non-photographic generated assets,
or log as open TODO — never fabricate a "matching" photo) → Wire (update manifest,
write final stage report with funnel counts, e.g. ProFix's "199 → 86 → 21").

**Outputs every time:** reusable scrape script, staged folders (`legacy-raw/`,
`legacy-sorted/`, `approved/`), an image manifest (source URL, matched service,
matched location, quality flags), per-stage `docs/` reports, an open-TODO list.

## 6. Local SEO page engine

- **Data structure:** one geography data file, one object per town/area — single
  source of truth for `/areas/[slug]`, the `/areas` hub, the sitemap, and footer
  links.
- **Tiering:** tier 1/2/3 by distance from base (confirm per business/region, don't
  assume ProFix's distances).
- **Anti-thin-content approach (non-negotiable):** genuinely distinct local detail
  per page (landmarks, district, nearest neighbour). Headline towns get a
  hand-written intro; the rest use a `getLocalIntro()`-style helper composing a
  unique paragraph from that town's own data — the explicit defence against
  Google's thin/"spun" location-page penalty.
- **Template:** `app/(marketing)/areas/[slug]/page.tsx`, `dynamicParams = false`,
  `generateStaticParams` pre-renders every entry, `generateMetadata` gives a unique
  title/description per town.
- **Page contents per town:** H1 with town + service, localized intro, linked
  service list, project photo (geographically relevant if one exists), embedded
  map, reviews snippet, CTA, JSON-LD (`Service` + `LocalBusiness` with
  `areaServed`).
- **Hub page:** `/areas` lists every town grouped by tier/district — every town
  reachable in one click.

## 7. SEO infrastructure

- **Metadata:** shared `buildMetadata()` — title template, canonical URLs,
  OpenGraph/Twitter tags.
- **Structured data:** LocalBusiness JSON-LD with the correct schema.org subtype for
  the trade (`RoofingContractor`, `Plumber`, `HomeAndConstructionBusiness`, etc.),
  shared `#business` `@id`, opening hours, `areaServed` listing Tier 1/2 towns.
- **Sitemap:** `app/sitemap.ts` — every static page + every `/services/[slug]` and
  `/areas/[slug]`, Tier 1 towns higher priority, `/style-guide` excluded.
- **Robots:** `app/robots.ts` — allow all, disallow `/style-guide`, point to
  sitemap, set `host`.
- **Migration redirects (migrations only):** HTTP→HTTPS + old-URL→new-URL 301s in
  `next.config.ts`, configured **before** go-live. Keep old slugs identical where
  possible; explicit 301 per URL that must change.

## 8. Phased build plan

| Phase | What | Output |
|---|---|---|
| 0 | Discovery | Confirm brand colours/logo direction, scrape old site content + images, confirm final town list |
| 1 | Scaffold | Next.js + Tailwind project, design tokens, GitHub repo |
| 2 | Design system | Buttons, cards, nav, footer, section layouts (frontend-design skill) |
| 3 | Core pages | Home, Services, About, Contact, Gallery |
| 4 | Local SEO engine | Geography data file, `/areas/[slug]` template, `/areas` hub page |
| 5 | SEO infrastructure | Metadata, JSON-LD schema, sitemap.ts, robots.ts, canonical tags |
| 6 | Forms + integrations | Contact form, phone/click-to-call, Google Map |
| 7 | QA | Mobile responsiveness, Lighthouse/PageSpeed pass, broken link check |
| 8 | Deploy | GitHub → Vercel, attach domain, force HTTPS, redirects |
| 9 | SEO handover | Submit sitemap to GSC, request indexing, set up 301s for any old URLs |

## 9. Site architecture (adapt paths/service slugs per project)

```
/                          → Home
/services/                 → Services overview
/services/{service-1}/
/services/{service-2}/
/services/{service-n}/     → one per real service from §0
/areas/                    → Hub page listing all covered towns
/areas/[slug]/             → One dynamic route → generates all Tier 1–3 town pages
/gallery/                  → Reused project photos, categorized
/reviews/
/about/
/contact/
/blog/ (optional, for fresh content signals)
sitemap.xml, robots.txt    → auto-generated
```

---

## 10. Claude Code prompts — paste into the extension, in order

Fill in the `{{PLACEHOLDER}}` values from §0 before using these. Each prompt
assumes the previous one has been reviewed and approved first (review-gated, per
§11).

### Prompt 1 — Project scaffold
```
Set up a new Next.js 15 project using the App Router and TypeScript in this folder.
Add Tailwind CSS v4. Add ESLint and Prettier with sensible defaults.
Create this initial folder structure:
- app/(marketing)/ for public pages
- components/ui/ for shared components
- data/ for structured content (services.ts, {{geography-file}}.ts)
- lib/ for helpers (e.g. seo.ts for metadata helpers)
- public/images/legacy/ for migrated photos
Initialize a git repository and create a sensible .gitignore for Next.js.
Do not add any content yet — just the scaffold.
```

### Prompt 2 — Design system
```
Use the frontend-design skill to establish a design system for a UK {{TRADE_CATEGORY}}
company called "{{BUSINESS_NAME}}", based in {{BASE_TOWN}}. The brand should feel
trustworthy, local, and professional — not generic corporate SaaS. Avoid the
default blue-gradient "AI startup" look.

Define in tailwind config + a design-tokens file:
- A primary colour suited to the {{TRADE_CATEGORY}} trade (propose 2-3 options with
  reasoning) — {{if existing brand colors found in discovery, insert: "seeded from
  the business's existing brand colors: {{EXTRACTED_COLORS}}"}}
- Type scale using a clean, highly legible sans-serif for body text and a slightly
  stronger weight for headings
- Spacing scale, border radius scale, shadow scale
- Button variants (primary CTA, secondary, ghost)
- Card component for services/testimonials
Build a /style-guide page (not linked in nav) that shows all of this so I can review
it before we build real pages.
```

### Prompt 3 — Homepage
```
Build the homepage at app/page.tsx using the design system.
Sections, top to bottom:
1. Header with logo, nav (Services, Areas Covered, Gallery, Reviews, About, Contact),
   phone number prominent, and a "Get a Quote" CTA button
2. Hero: headline about {{TRADE_CATEGORY}} services across {{REGION}}, subheadline
   mentioning {{years established / family-run, from real founding date}}, primary
   CTA, and a real project photo (placeholder path for now if not yet available)
3. Services grid ({{SERVICE_COUNT}} services, icon + short description + link)
4. "Areas We Cover" teaser — short blurb + a prominent link to /areas
5. Trust section — years in business, reviews summary, real photos grid
6. Contact/quote CTA band
7. Footer with services list, areas covered links, contact details, socials
Make it fully responsive, mobile-first. Use semantic HTML and accessible markup
(proper heading hierarchy, alt text placeholders, aria labels on icon buttons).
```

### Prompt 4 — Service pages
```
Create {{SERVICE_COUNT}} service pages under app/(marketing)/services/:
{{list each real service slug here, e.g. gutter-repairs, gutter-replacement, ...}}

Each should share a common layout component (components/ServicePageLayout.tsx) that
includes: hero with service name, description section, "what's included" list,
before/after or example photo section, FAQ section, and a closing CTA linking to
/contact. Populate real, specific trade copy for each service (not lorem ipsum) —
UK English, practical and confidence-inspiring tone, no generic AI filler phrases.
```

### Prompt 5 — Local SEO parish/town page engine
```
Create data/{{geography-file}}.ts exporting a typed array of objects, one per
town/parish, with fields: slug, name, district, tier (1, 2, or 3), nearbyLandmarks
(string array), distanceFromBaseMiles (number, approximate).

Populate it with this list, tier by tier:

{{paste the confirmed Tier 1 / Tier 2 / Tier 3 town list from §0 discovery here}}

Then build a dynamic route at app/(marketing)/areas/[slug]/page.tsx that:
- Uses generateStaticParams to pre-render a page for every entry
- Uses generateMetadata to create a unique title/description per town
  (e.g. "{{SERVICE_PHRASE}} in {name}, {{REGION}} | {{BUSINESS_NAME}}")
- Renders: H1 with town name, a genuinely localized intro paragraph referencing the
  district and nearby landmarks, the services as a linked list, a project photo, an
  embedded Google Map centered on the town, reviews snippet, and the standard CTA
- Includes JSON-LD structured data (Service + LocalBusiness with areaServed) in the
  page head

Also build /areas/page.tsx as a hub page listing all towns grouped by tier/district,
each linking to its town page — this is critical internal linking for SEO, so make
sure every town page is reachable from here in one click.
```

### Prompt 6 — Contact form
```
Build /contact/page.tsx with a contact form (name, phone, email, address/postcode,
message, and a dropdown for "which service do you need"). Submit it client-side to
Web3Forms (I'll provide the access key) with proper validation and a success/error
state. Include the business phone number as a prominent click-to-call link and embed
a Google Map of the business location.
```

### Prompt 7 — SEO infrastructure
```
Add app/sitemap.ts that programmatically includes every static page plus every
generated /areas/[slug] page from data/{{geography-file}}.ts.
Add app/robots.ts allowing all crawling and pointing to the sitemap.
Add a lib/seo.ts helper that generates consistent Metadata objects (title template,
description, canonical URL using {{CANONICAL_URL}} as the base, OpenGraph tags, and
a default social share image) — use this helper across every page.
Add JSON-LD LocalBusiness schema (type {{SCHEMA_SUBTYPE}}) to the root layout with
the business name, address, phone, opening hours, and areaServed listing the Tier 1
and Tier 2 towns.
```

### Prompt 8 — Image migration
```
I'm providing a folder of images scraped from the old site at
public/images/legacy-raw/. Write a script (scripts/process-legacy-images.ts) that:
- Renames each file to a descriptive slug based on my provided mapping (I'll supply
  a CSV of old filename → new descriptive name)
- Optimizes and resizes them appropriately for web (max width 1920px, compressed)
- Outputs them to public/images/
Then update the homepage, services pages, and gallery page to use next/image with
these real photos instead of placeholders.
```

### Prompt 9 — Pre-launch QA
```
Run through the whole site and check: every internal link resolves, every page has a
unique title and meta description, all images have meaningful alt text, the site is
fully responsive from 360px to 1920px wide, there are no console errors, and Lighthouse
scores are reasonable for Performance, Accessibility, Best Practices and SEO. Fix
anything found. Then build app/not-found.tsx as a friendly branded 404 page with links
back to Home and Areas.
```

### Prompt 10 — Deployment prep
```
Prepare this repo for deployment: add a proper README with setup instructions, make
sure environment variables (Web3Forms key etc.) are read from process.env and never
hardcoded, add a .env.example file, and add a next.config.ts with images.domains
configured if needed. Do not deploy — I'll connect this repo to Vercel manually.
```

---

## 11. Principles carried across every rebuild (non-negotiable)

- **Review-gated checkpoints:** nothing is wired live without human review of the
  previous stage.
- **Never fabricate data:** no invented star ratings, testimonials, "years
  established" figures, or review counts — ever.
- **Single source of truth for shared data:** one data file per data type — never
  duplicate facts across many pages.
- **Prefer real assets over generated ones:** real photography, real logos, real
  brand colors where they exist.
- **Keep destructive changes reversible until sign-off.**
- **Honesty on location/provenance:** never attribute a place to content or an
  image without real evidence.
- **A report/log at every major stage** in `docs/[stage-name].md`.
- **Design must fit the industry and the business, not the last project.**
- **Use the named Claude skills at the named stages** — don't improvise around
  them or skip them.

---

## 12. Go-live execution — GitHub, Vercel, Web3Forms, GSC (step-by-step)

Prompt 10 only *prepares* the repo. This section is the actual sequence of manual
actions to get the site live — do these in order, checking off each before moving
to the next. This is where ProFix hit its real-world snag (a DNS/nameserver check
that had to happen before the GitHub push could even be assessed as unblocked), so
don't assume any step is a formality until it's confirmed.

**A. GitHub**
1. Create the repo (private, under the developer's or client's account as agreed).
2. Connect the local project to the remote and push — do this **early in the
   build**, not saved for the end (see §2's version-control row). If a push fails,
   don't assume it's a Git problem — check whether it's actually a domain/DNS
   issue blocking something else in the pipeline first (this is exactly what
   happened on ProFix: the real blocker was a missing DNS management tab at the
   registrar, not Git itself).
3. Confirm the `main`/`master` branch is what Vercel will track.

**B. Vercel**
4. Import the GitHub repo as a new Vercel project.
5. Add environment variables in the Vercel project settings — at minimum the
   Web3Forms access key (see C below) — before the first production deploy, so the
   contact form isn't live-but-broken.
6. Trigger the deploy, confirm the build succeeds, and check the preview URL works
   end-to-end (nav, forms, images) before attaching the real domain.
7. Attach the custom domain in Vercel. Vercel issues free automatic SSL the moment
   the domain is attached — this is what solves HTTPS, no extra config needed.
8. **Check where DNS is actually managed** before assuming a simple handoff — for a
   migration, the registrar (e.g. Fasthosts) may or may not be the DNS host; check
   nameservers first. Point DNS at Vercel per Vercel's instructions (A/CNAME
   records as directed in the Vercel dashboard).
9. Confirm the canonical URL redirect is working as intended (e.g. apex →
   www, or vice versa — whichever was set in §0) and that it's a 301/308, not a
   302.
10. Confirm HTTPS is live and HTTP redirects to HTTPS site-wide.

**C. Web3Forms**
11. Create/confirm the Web3Forms access key for this business.
12. Add it to Vercel's environment variables (e.g.
    `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`) — never hardcoded in the repo.
13. Redeploy if the env var was added after the first deploy (env var changes
    require a redeploy to take effect).
14. Submit a real test message through the live contact form and confirm it
    arrives, before considering the form "done."

**D. Google Search Console**
15. **For migrations:** check whether the existing property is a **Domain-level**
    property (covers http, https, and www variants automatically) before creating
    a new one — a domain-level property usually already covers the new HTTPS/www
    combination, and adding a redundant property just fragments the history you're
    trying to preserve. Only add a new http/https-specific property if the
    existing one is protocol-specific, verifying via DNS TXT record.
16. **For new builds:** create the property fresh (Domain property is usually the
    right choice), verify via DNS TXT record at the registrar.
17. Submit the new `sitemap.xml` URL in GSC.
18. Use URL Inspection to request indexing for the homepage and the highest-
    priority town/area pages first (don't try to force-index all of them at once —
    prioritise Tier 1 towns).
19. Update the Google Business Profile listing with the new website URL.
20. Check the GSC "Links" report for any old backlinks pointing at URLs that
    changed — add explicit 301s for those if not already covered by the redirect
    rules in `next.config.ts`.
21. Update Bing Webmaster Tools too (small effort, often forgotten).

---

## Post-launch checklist

- [ ] Domain attached in Vercel, HTTPS certificate active
- [ ] 301 redirects confirmed working (http→https, non-canonical→canonical)
- [ ] New/existing GSC property verified for the canonical URL (domain-level
      property checked first before creating a redundant new one)
- [ ] sitemap.xml submitted in GSC
- [ ] URL Inspection → request indexing on homepage + top 10 town pages
- [ ] Google Business Profile updated with new website URL
- [ ] Old backlinks checked (Ahrefs/GSC "Links" report) — 301 any old URLs that changed
- [ ] Bing Webmaster Tools also updated
- [ ] Web3Forms access key confirmed working with a real test submission
- [ ] Environment variables confirmed present in Vercel (not hardcoded anywhere in
      the repo)

---

## Applying this template — worked example

For `completesweep.uk` (a chimney sweep):

1. Work through §0 with the client — real founding date, phone, base town, radius,
   services, and fetch the current live site for logo/colour extraction.
2. Confirm migration vs new-build status and domain/DNS/GSC situation.
3. Fill in the `{{PLACEHOLDERS}}` in §10's prompts with the sweep's real details.
4. Run Prompts 1–10 in order through Claude Code, reviewing each stage before
   proceeding (§11).
5. Design system seeded from the sweep's real brand colors if any exist, or a fresh
   soot/flame-toned direction if not — never ProFix's iron/amber by default.
6. Real service list: chimney sweeping, CCTV surveys, bird guard fitting, HETAS
   certification, etc. — whatever they actually offer.
7. Image pipeline per §5, Nano Banana used only where stage 9 allows.
8. Local SEO engine per §6 with the correct regional geography source.
9. Deploy per the checklist above, GitHub remote connected from the start.
10. Maintain a live `PROJECT-REBUILD-completesweep.md` copy of this file as it
    progresses.
