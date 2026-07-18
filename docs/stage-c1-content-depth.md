# Stage C1 — town-service content depth, split by tier

Audit finding C1 (content depth) on the **186 roofing town-service pages** —
`/{service}/{town}` for the six listed services across the 31 towns. The fix is
deliberately uneven, driven off `tier` in `data/parishes.ts`, and treats the two
halves of the long tail differently.

**Not touched:** CP2's 31 cherry-picker town pages (confirmed fine, and the
reference standard for the expansion), the base un-suffixed service pages (fixed
in an earlier batch), and the `/areas/[slug]` templates beyond keeping them as the
canonical target.

## Where things live

| File | What |
| --- | --- |
| `components/services/ServicePageLayout.tsx` | `townServiceIntro` now splits on tier; new `townServiceIntroExpanded` + `districtSentence` helpers. |
| `components/services/townServicePage.tsx` | `townServiceMetadata` adds noindex + `/areas/{town}` canonical for `tier >= 3`. |
| `lib/seo.ts` | `buildMetadata` gains an optional `canonicalPath` override. |
| `app/sitemap.ts` | `townServicePages` cross-product filtered to `tier <= 2`. |

## The tiers

| | Towns | Pages | Treatment |
| --- | --- | --- | --- |
| **Tiers 1–2** | 19 | 114 | **Expand** the intro to a bespoke ~150 words. |
| **Tiers 3–4** | 12 | 72 | **Noindex + canonical** to `/areas/{town}`. Not expanded. |

Tier counts come straight from `parishes` (T1=6, T2=13, T3=10, T4=2). Everything
below reads `tier` from that one source, so the expansion, the noindex rule and
the sitemap filter cannot drift apart.

## Tiers 1–2 — expand (114 pages)

The old intro was ~50 words: one or two sentences with the town name and landmarks
dropped in. `townServiceIntroExpanded` takes it to a genuinely bespoke ~150-word
block, built the same honest way CP2's `cherryPickerTownPage` builds its intro:

- a **lead paragraph** anchored on the service (`content.localNoun`) and the
  town's own researched landmarks;
- a **place paragraph** off `districtSentence` — a three-way split (over the
  county border / our own borough of Pendle / the rest of Lancashire) that says
  where the town actually sits and what that means for a callout.

Every specific is a real field from `data/parishes.ts` (landmarks, road distance,
district, county). Nothing is spun or padded — the same honesty discipline as the
rest of the build. Because the service noun varies across the six services and
`districtSentence` varies across the towns, no two of the 114 pages read alike.

**Measured word counts** (were ~50):

| Page | Words | Place-case |
| --- | --- | --- |
| `/gutters/colne` | 154 | home town (distance 0) |
| `/health-checks/skipton` | 147 | over border, district == county |
| `/roof-leaks/haworth` | 160 | over border, district clause kept |
| `/velux-windows/foulridge` | 139 | Pendle |
| `/broken-tiles/clitheroe` | 133 | Lancashire, non-Pendle |

CP2's own intro sits at ~130 words, so this lands on the benchmark.

## Tiers 3–4 — noindex + canonical (72 pages)

These 12 towns' service variants are ~93% duplicate of the base service page. Rather
than expand a page we don't want competing, they stay **fully reachable and
functional** but tell search engines not to index them in their own right:

- `robots: { index: false, follow: true }` — dropped from results, but the crawler
  still walks their cross-links;
- canonical → `/areas/{town}` (og:url stays the page's real URL) — the area hub
  already carries proportionally more unique content and should represent the town.

`buildMetadata` grew a `canonicalPath` option for exactly this: almost every page
is self-canonical and leaves it unset; only these point their canonical elsewhere.

**Sitemap.** The 72 URLs are removed from `sitemap.ts` — a noindexed URL in the
sitemap is a contradictory signal. The `townServicePages` cross-product now runs
over `tier <= 2` towns only: 6 × 19 = **114**, down from 6 × 31 = 186. Total
sitemap URLs **277 → 205**. The `/areas/{town}` hubs and all 31 cherry-picker town
URLs remain listed in full.

**No pages removed.** `dynamicParams` stays `false`; nothing is pulled from nav,
cross-links or `generateStaticParams`. Tier 3 keeps its original short intro on
purpose — expanding a page we are telling Google not to index would be wasted
effort and a mixed signal. Tier 4 keeps its `extendedReach` copy unchanged.

## Verification

- `/gutters/reedley` (T3), `/roof-leaks/blackpool` (T4): `noindex, follow` + a
  canonical to `…/areas/{town}`.
- `/gutters/colne` (T1), `/gutters/skipton` (T2): no robots tag, self-canonical.
- Built sitemap: 205 `<url>` entries, zero Tier 3–4 town-service URLs, all 31
  `/areas/{town}` and all 31 `/cherry-picker-hire/{town}` present.

## Commit-history note

Originally committed as `0d60ff5`, which also swallowed the pre-existing,
uncommitted schema changes sitting in `ServicePageLayout.tsx`. That commit was
soft-reset and split into a schema commit (Stage C2/C3) and this content-depth
commit. The schema commit was later amended to fold in the `areas/[slug]` half of
C3, so the final SHAs are `5021ce4` (Stage C2/C3) and `013865f` (this stage). The
four files here are byte-identical to their state in the reviewed `0d60ff5`. See
`docs/stage-c2-c3-service-schema.md`.
