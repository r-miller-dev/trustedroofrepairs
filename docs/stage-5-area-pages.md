# Stage 5 — Area pages

`data/parishes.ts`, a dynamic `/areas/[slug]` for every town, and the `/areas`
hub. Replaces `data/locations.ts` (the honest six) with the full Tier 1–4
geography, and re-runs the gallery matcher against it.

## Where things live

| File                                    | What                                                              |
| --------------------------------------- | ----------------------------------------------------------------- |
| `data/parishes.ts`                      | The 31 towns, tiers, districts, landmarks, distances. **Read its header.** |
| `app/(marketing)/areas/[slug]/page.tsx` | The town page. Copy split by `copyTone`, JSON-LD, map, reviews.   |
| `app/(marketing)/areas/page.tsx`        | The hub — every town one click away, grouped by tier.             |
| `scripts/process-gallery-photos.ts`     | Now reads `parishes.ts`; new street-name and exclusion handling.  |

`data/locations.ts` is **deleted**. Its six towns, their verbatim client intros,
and `homeTown` all moved into `parishes.ts`. Consumers migrated: `Hero`,
`SiteFooter`, `AreasTeaser`, the gallery `[slug]` route, `sitemap.ts`.

## The brief's list was wrong in five places — all confirmed with the client

The rebuild plan's §6 table was checked against the actual geography before a
line was written. Five corrections, each put back to the client and signed off:

1. **Newchurch-in-Pendle and Goldshaw Booth are one place.** Goldshaw Booth is
   the civil parish (pop. 248); Newchurch is the village in it. The table listed
   both, in different tiers, at different distances — the same place twice.
   Merged to one entry (`newchurch-in-pendle`), named for the village.
2. **Preston is ~28 miles, not 12–20.** Moved from Tier 3 to Tier 4. The only
   evidence of work there is `IndustrialRoofRepairsPreston` — industrial roofing,
   out of scope — so a "your local Preston roofer" page would have been the least
   true page on the site.
3. **"Craven" is the wrong district for most of the list.** Craven District
   Council was abolished 1 April 2023 (now North Yorkshire Council). And Earby,
   Barnoldswick, Kelbrook, Salterforth, Bracewell were never in Craven — they're
   the "West Craven" area but administratively **Pendle, Lancashire** since 1974.
   Only Skipton, Gargrave and Cross Hills are North Yorkshire.
4. **Two parish names no longer exist.** "Haworth, Cross Roads and Stanbury" and
   "Bracewell and Brogden" were both abolished 1 April 2023. `parish` carries the
   name that exists today (`Haworth and Stanbury`, `Barnoldswick`).
5. **The tier mileage bands aren't real.** For ~a third of the list the plan's
   "0–5 / 5–12 / 12–20" is simply the wrong distance (Reedley ~5mi in the "12–20"
   tier; Skipton 11 in "5–12"). The tier grouping is kept as an editorial
   grouping; the **bands are never printed**, and each town shows its own real
   road distance. See the note on `tier` in `parishes.ts`.

## Two rules the town page enforces in code, not just prose

**Tier 4 gets different copy, derived not typed.** `copyTone` is
`extendedReach` for Tier 4 and `local` otherwise, and it is computed from `tier`
where `parishes` is assembled — an entry *cannot* state it. Blackpool (45mi) and
Preston (28mi) get "we've completed roofing projects in {town}", a
"Roofing Projects in" title rather than "Roof Repairs in", and a second paragraph
that actively turns small-job traffic away. They also **name no landmarks** in
the body: landmark-dropping is a local-knowledge signal and these are the two
towns with no local knowledge to signal — the first draft produced "a bigger job
in Blackpool, anywhere from Blackpool Tower, Blackpool Pleasure Beach or The
Promenade", which reads like touting at the Pleasure Beach.

**No `Review`/`AggregateRating` JSON-LD.** Same rule as the gallery and service
pages (CLAUDE.md, `data/reviews.ts`): the testimonials are placeholder, so the
graph is `RoofingContractor` + `Service` with `areaServed` only, and the
on-page placeholder notice renders in production. This was verified on the live
render, not just asserted.

## The gallery re-run: a silent regression the old code would have shipped

Re-running `process-gallery-photos.ts` against `parishes.ts` (the plan said to,
once Keighley/Skipton/Clitheroe existed) does **more** than resolve nulls, and
two of those extra effects are traps the script now handles:

- **`VeluxWindowsKeighleyRdColne` would have un-tagged itself.** Adding Keighley
  made "Keighley" match as a town — but here it's a street (Keighley Rd), so the
  job matched Keighley **and** Colne, went ambiguous, and dropped to
  `town: null`. It had been correctly tagged Colne since the first run. The old
  street-name check only *noted* this and kept the match; it now **discards** a
  town whose every occurrence is a street name. The job stays Colne.
- **Five "out by decision" folders would have published themselves.** `inScope`
  is `service || town`, so adding Skipton/Clitheroe/Blackpool/Preston pulled in
  `ConservatoryRoofBlackpool`, `IndustrialRoofRepairsPreston`, `KitchenRoofClitheroe`,
  `RoofingWorkSkipton`, `FireStoneRubberRoofSkipton` — conservatory/industrial/
  rubber work the site doesn't sell, tripling the gallery and reversing a
  documented sign-off. New `EXCLUDED_JOBS` set keeps them out and **reports them
  every run** under their own heading, `--all` included, so "out" stays visible.

Net effect on `data/gallery.ts`: exactly two `matchedTown` nulls resolved
(`commercial-gutter-re-lining-keighley` → keighley,
`liquid-rubber-gutter-re-line-clitheroe` → clitheroe) and their 24 alt texts
improved. Images are **byte-identical** (deterministic encode) — no repo churn.
Still 14 jobs, 143 images.

## Town page project photo

If a town has a real gallery job (`matchedTown === slug`), the page shows its
cover and links through to `/gallery/[slug]` — genuine local evidence. Towns with
work today: Colne, Nelson, Barrowford, Trawden, Foulridge, Keighley, Clitheroe.
Everything else falls back to a real (but not local) jobsite photo, captioned so
it never *claims* to be local. Blackpool and Preston have no fallback-worthy
local photo (their evidence folders are excluded), and use the generic treatment.

## Map embed

Keyless `maps.google.com/maps?...&output=embed`, because there's no Maps API key
and the official Embed API renders a grey box without one. If Prompt 7 provisions
a key, move to `/maps/embed/v1/place`. Each iframe has a required `title` and
`loading="lazy"`.

## Follow-ups for later prompts

- **Postcodes**: only the six original towns have one (`postcode` is `null`
  elsewhere — not guessed). Worth filling in for the rest before launch.
- **`RoofingContractor` `@id`** points at `/#business`, the site-wide node Prompt
  7 will define once. Until then it's a dangling reference that resolves to
  nothing — harmless, but Prompt 7 should land the node.
- **`_redirects`**: the live site used `/locations/<town>.html`; the new scheme is
  `/areas/<slug>`. Still an open TODO in the plan.
- Header nav still lists `/reviews`, `/faq`, `/about`, `/contact` — 404 until
  Prompt 6. Not in the sitemap yet, by design.
