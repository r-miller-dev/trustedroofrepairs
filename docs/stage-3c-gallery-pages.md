# Stage 3c — Gallery pages

`/gallery` plus 14 statically generated job pages, built from `data/gallery.ts`.
The **Gallery nav item now resolves** — it had 404'd since Stage 3 added it.

## Where things live

| File                                   | What                                                     |
| -------------------------------------- | -------------------------------------------------------- |
| `app/(marketing)/gallery/page.tsx`      | Hub. One tile per job.                                   |
| `app/(marketing)/gallery/[slug]/page.tsx` | One job's photo set + `ImageGallery` JSON-LD.          |
| `app/sitemap.ts`                        | **Created here.** Prompt 7 owns it — see below.          |
| `lib/design-tokens.ts`                  | Gained `siteUrl` + `absoluteUrl()`.                      |
| `app/layout.tsx`                        | Gained `metadataBase`.                                   |

## Framing: a portfolio, not a services list

The hub shows **every** job in `gallery.ts`, including those whose folder name
never resolved to a service the site sells. The photos are evidence of the
standard of work, not a claim about what's on the menu — filtering one out to
satisfy a taxonomy no visitor can see throws away real proof.

The precision lives in the **cross-links** instead: Prompts 4/5 pull a job onto a
service or town page only where `matchedService`/`matchedTown` says so. Hub
inclusive, targeted links narrow.

## CP1: why nothing links to `service.href`

`data/services.ts` carries a live warning: its `cherry-picker-hire` entry has an
`href` pointing at a page **Prompt CP1 hasn't built**. Wiring `matchedService` →
`service.href` here would ship a `/cherry-picker-hire` 404 the moment these pages
rendered.

So matched service and town render as **plain text chips, never links**. Verified
by grepping all 15 rendered pages for the href (0 occurrences) rather than
reasoning about it. Cross-links stay Prompt 4/5's job, and **CP1 must land before
whichever of those wires them**.

## Layout: justified rows, not a grid

The photo set is **mixed orientation** — 125 portrait to 18 landscape overall,
and **6 of 14 jobs mix both within one set**. Two obvious approaches both fail:

- A fixed-column grid at natural heights leaves a landscape shot in a column
  sized for a portrait one, i.e. a **half-empty cell**. It reads as broken.
- Cropping everything to a uniform tile can take **the actual repair out of
  frame**, on the page whose entire purpose is evidence.

So each photo's `flex-basis` **and** `flex-grow` are set to its aspect ratio.
Flexbox distributes leftover space in proportion to the same ratio, so every item
on a row scales by an identical factor and the row lands on **one common height**
— nothing cropped, order untouched, wide shots simply taking more of the row.

```
width_i  = r_i · (B + F/Σr)      →  height_i = B + F/Σr   — identical for all
```

Details that are load-bearing:

- **`--photo-h` is the only knob**, and it must be responsive. It decides how many
  photos fall on a row before wrapping; a row then fills the width whatever it
  holds. A single value putting 3 portraits on a 1152px row puts **one** on a
  608px tablet row, blown up full width. Now `18rem` / `lg:25rem`.
- **`25rem`, not the obvious `26rem`.** At 26rem two landscapes need 1121px of a
  1120px row and miss by ~1px, dumping the first photo onto a row of its own at
  full width. It looks deliberate and isn't.
- The **basis goes through a custom property**, not an inline `flex-basis`: an
  inline basis beats any class, so `basis-full` would be silently dead code and
  the mobile case would never fire.
- A trailing **spacer `<li>` absorbs the last row's slack**, or a final row of one
  or two photos grows full-width and towers over everything above it.
- Below `sm`, rows are abandoned entirely — one photo per row.

> Only screenshots caught any of this. The markup, the build, and the types were
> all clean while the page looked broken. Measuring rendered widths then caught
> the 213px-per-photo packing and the 1px overflow.

## Schema and metadata

- **`ImageGallery` + `ImageObject`** per job page, with real dimensions.
- **No `datePublished`/`dateCreated`.** The shoot dates exist in the originals'
  EXIF but aren't carried into `gallery.ts`, and dates are not to be invented.
- **No `Review`/`AggregateRating` anywhere** — see `CLAUDE.md`. Verified 0 across
  all 14 pages.
- `<` is escaped in the JSON-LD payload so a `</script>` in any string can't close
  the tag early. Nothing in `gallery.ts` contains one *today*, but that's a
  property of the current data, not a guarantee.
- **Descriptions lead with the job title.** Four folders resolve to the same
  service and photo count, so a summary-led description gives all four
  "Gutter Cleaning & Repairs — 12 photos." verbatim. Titles are unique by
  construction (the script hard-fails on slug collisions). 14/14 unique.
- `dynamicParams = false` — only the 14 slugs exist; anything else 404s.

## Copy: what is deliberately not said

- **No "before"/"after" labels.** The 12-photo cap is sampled to keep the first
  and last frame, so the sequence says it — but the intake doesn't record it and
  it isn't ours to assume.
- **Not "one job".** Thirteen folders are; `cherry-picker-hire` is a 2019–2020
  portfolio across two phones. `gallery.ts` records nothing distinguishing them,
  so the wording claims neither. Costs a preposition, claims nothing false.
- **Not "Roofing work in <town>"** for a town-only match. The town matched, the
  trade didn't. It would also be wrong: `dryrods-trawden` is a **damp-proofing**
  product, not a roof. The processing script's `altText` makes the same call.

## Ahead of schedule — Prompt 7 inherits these

- **`app/sitemap.ts`** lists only routes that exist *today*. Submitting a 404 to
  Google is worse than omitting it — **add each route as its prompt builds it**.
  `/style-guide` is deliberately absent and should be `robots.ts`-disallowed.
  `lastModified` is omitted rather than set to build-time `now()`, which would
  claim every page changed on every deploy.
- **`metadataBase`** in `app/layout.tsx`, from `siteUrl`. Without it Next emitted
  a *relative* `<link rel="canonical" href="/gallery/...">`.
