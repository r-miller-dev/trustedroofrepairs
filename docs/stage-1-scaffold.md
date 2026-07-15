# Stage 1 — Project scaffold

**Date:** 2026-07-15
**Prompts:** §10 Prompt 1 (reconnaissance) + Prompt 1b (placement & scaffold)
**Status:** Complete. Build, lint and format all pass. Ready for Prompt 2 (design system).

---

## 1. What was found

### Placement

The project root held only two planning docs (`MASTER-REBUILD-TEMPLATE.md`,
`PROJECT-REBUILD-trustedroofrepairs.md`) and the `reference/` folder. No filename
collisions with a Next.js scaffold, so the scaffold went **directly into the root**
as instructed, with `reference/` left in place as read-only source material.

`reference/` was **not modified or deleted**. This was verified, not assumed — see
§4 below.

### Confirmed findings (independently re-verified this stage)

Both corrections carried forward from Prompt 1 were re-checked against the source
rather than taken on trust:

| Claim | Verification | Result |
|---|---|---|
| No logo exists anywhere in the source | `find` across `reference/` for `*logo*`, `*favicon*`, `*icon*`, `*.svg`, `*.ico` | **Zero hits — confirmed.** |
| No favicon anywhere | `grep` for `rel="icon"` / `apple-touch-icon` across all HTML | **Zero hits — confirmed.** |
| `Organization` JSON-LD uses a jobsite photo as `logo` | `reference/scripts/prepare-site.js:52` | **Confirmed.** |

On the third: line 52 reads `logo: COMPANY.ogImage`, and `COMPANY.ogImage`
(line 16) resolves to `${baseUrl}/images/photo-roof-ridge-tiles.jpg`. So the
`logo` field is literally the OG share image — a photo of roof ridge tiles. This
fails Google's logo rich-result requirement, which expects an actual brand mark.

### New findings this stage (not previously in the plan)

Two things surfaced that contradict or extend the plan's open TODOs:

1. **A business email already exists in the source.** The plan lists "Business
   email address" as an open TODO ("not present on current site"). It *is*
   present: `reference/scripts/prepare-site.js:15` sets
   `email: 'info@trustedroofrepairscolne.co.uk'`. Worth noting that this is on the
   **old** `trustedroofrepairscolne.co.uk` domain, not `trustedroofrepairs.uk` —
   so it may or may not still be monitored. **Confirm with the client before
   wiring it into Web3Forms notifications (Prompt 6)** rather than assuming it
   works.

2. **The site has already been through one domain migration.**
   `prepare-site.js:17-21` carries an `oldDomains` array listing four variants of
   `trustedroofrepairscolne.co.uk` (http/https × apex/www). The current
   `trustedroofrepairs.uk` domain is itself a rename. This is context the plan
   didn't capture, and it's relevant to the go-live redirect work (§12 / Prompt 7):
   there may be live redirects from the old domain that need preserving.

Both are logged as new TODOs in §5.

---

## 2. What was done

### Scaffold

Created with `create-next-app` in a temp directory, then copied into the root so
that `reference/` was never inside the generator's blast radius.

- **Next.js 16.2.10** (App Router) + React 19.2.4 + TypeScript
- **Tailwind CSS v4** (4.3.2)
- ESLint 9 (`eslint-config-next`)
- Import alias `@/*`

**Deviation from the plan, approved:** §2 of the plan specifies Next.js 15;
`create-next-app@latest` now produces **Next.js 16**. Confirmed with Richard to
take 16, since this is a brand-new build and every API the plan depends on (App
Router, Metadata API, `sitemap.ts`, `robots.ts`, `next/image`,
`generateStaticParams`) is supported. Note that Next 16 ships an `AGENTS.md`
warning that some of its APIs differ from the model's training data, with bundled
docs at `node_modules/next/dist/docs/` — worth consulting in later prompts rather
than writing Next 15 idioms from memory.

### Folder structure

```
app/(marketing)/     public pages
components/ui/       shared components
data/                structured content (services.ts, parishes.ts to come)
lib/                 helpers (seo.ts to come)
public/images/legacy/ migrated photos (Prompt 8)
docs/                stage reports
```

Each is currently empty with a `.gitkeep`, since git won't track empty directories.

### Prettier

Added `prettier`, `eslint-config-prettier` (disables ESLint rules that would fight
Prettier) and `prettier-plugin-tailwindcss` (canonical class ordering — already
proved itself by re-sorting `layout.tsx`).

Scripts: `npm run format`, `npm run format:check`.

**`.prettierignore` excludes `reference/`** — without it, a stray `npm run format`
would rewrite the old site's source, which is exactly what must not happen.
`reference/` is also excluded in `eslint.config.mjs` so its ~1,000-line legacy JS
doesn't pollute lint output.

### Boilerplate removed

`create-next-app`'s demo assets were deleted rather than left to rot: the five demo
SVGs in `public/`, and the demo content in `app/page.tsx` (replaced with a neutral
placeholder — Prompt 1 says add no content yet).

**`app/favicon.ico` was also deleted.** Next ships a default one, but the plan is
explicit that no favicon exists and that Prompt 2 must produce a real set. Leaving
Next's default in place would have been a fake asset sitting exactly where the real
one belongs — the same class of mistake as the jobsite-photo-as-logo bug above.

### `.gitignore`

Started from the Next.js default, plus:
- `!.env.example` — the default `.env*` would have ignored the example file that
  Prompt 10 needs committed.
- `.idea/`, `*.swp` — editor noise.
- `/reference/node_modules/` — in case the legacy build script is ever run.

`.DS_Store` was already covered by the default, so `reference/images/.DS_Store` is
correctly excluded from git (the file itself is left on disk, untouched).

### Git

`git init` on the root, single initial commit. `reference/` **is** committed (54
files) — it's the provenance record for the entire rebuild, so it belongs in
history where it can't be lost. `node_modules/` correctly excluded.

---

## 3. One real problem found and fixed

The first `npm run build` **failed**:

```
./app/globals.css
Module not found: Can't resolve 'images/background2.png'
```

**Cause:** Tailwind v4 automatically detects source files by scanning the project
directory. Because `reference/` lives *inside* the project root, Tailwind was
scanning the old site's HTML and generating rules for its classes.
`reference/index.html` and `reference/gallery.html` use arbitrary-value classes:

```
bg-[url('images/background.png')]
bg-[url('images/background2.png')]
```

Tailwind duly emitted `background-image:url(images/background2.png)`, and Next
tried to resolve that as a module. It doesn't exist in `public/` — those images
are still in `reference/images/`, pending migration in Prompt 8.

**Fix** (in `app/globals.css`): disable automatic detection and scope scanning to
code we actually own.

```css
@import "tailwindcss" source(none);

@source "../app";
@source "../components";
@source "../data";
@source "../lib";
```

**Why this matters beyond the immediate error:** this is a standing hazard created
by the decision to keep `reference/` inside the project root. Without the fix,
Tailwind treats the old site as source for the new one — meaning the CSS bundle
would silently bloat with dead rules from legacy markup, and this build error would
have reappeared under a different name after Prompt 8 moved the images. The scoping
is the permanent fix, not a workaround. **Any new top-level source directory added
later must be added to the `@source` list**, or its classes won't be generated.

---

## 4. Verification

Not assumed — actually run:

- `npm run build` — **passes.** Compiles in ~4s, 3 static pages (`/`, `/_not-found`).
- `npm run lint` — **passes**, clean.
- `npm run format` — **passes.**
- **`reference/` integrity — verified by checksum.** A recursive `md5sum` of every
  file in `reference/` was taken before and after a full `npm run format` run:
  `759bedc92dacf65e316746dbfc1cca9e` both times. **Byte-identical.**

### Known, accepted

`npm audit` reports 2 moderate vulnerabilities: PostCSS `<8.5.10`
(GHSA-qx2v-qp2m-jg93, XSS via unescaped `</style>` in CSS stringify output),
reached transitively via `next`. **Not fixed, deliberately** — `npm audit fix
--force` wants to install `next@9.3.3`, a catastrophic downgrade. The advisory
concerns CSS stringification of untrusted input, which isn't part of this site's
threat model (we author all CSS; nothing user-supplied reaches PostCSS). It
resolves when Next bumps its own dependency. Revisit at Prompt 9 (QA).

---

## 5. Open TODOs

Carried forward, unchanged:

- [ ] Real founding date / "years established" — still needed before Prompt 3
- [ ] Exact base address/postcode
- [ ] Confirm hero photo (workman, blue hard hat) provenance before Prompt 8
- [ ] DNS registrar / GSC property check
- [ ] **Real reviews** to replace the 3 placeholder testimonials — pre-launch blocker
- [ ] Confirm Tier 1/2/3 geography table before Prompt 5
- [ ] Web3Forms access key
- [ ] Rewrite `_redirects` for the new clean-URL `/areas/[slug]` scheme

Resolved this stage:

- [x] Logo — confirmed none exists; **Prompt 2 designs one**
- [x] Favicon — confirmed none exists; Next's default deleted so it can't be
      mistaken for a real asset; **Prompt 2 produces a real set**

New, added this stage:

- [ ] **Confirm `info@trustedroofrepairscolne.co.uk` is still monitored** before
      using it for Web3Forms notifications (Prompt 6). It's on the *old* domain.
      This partially resolves the "business email" TODO — the address was found in
      the source, contrary to the plan's note that none existed — but an address
      that exists in a build script is not the same as one that receives mail.
- [ ] **Check for live redirects from `trustedroofrepairscolne.co.uk`** (4 variants
      listed in `prepare-site.js:17-21`) before go-live. The current domain is
      itself a rename; there may be redirect infrastructure worth preserving.

---

## 6. Carried forward into later prompts

- **Prompt 2 (design system):** design a real logo — no asset exists, the current
  mark is a runtime Font Awesome glyph (`fa-house-chimney-crack`). Produce a real
  favicon set. Fonts are currently scaffold-default Geist; swap to Lexend (or a
  justified alternative) here.
- **Prompt 7 (SEO infrastructure):** the rebuilt `LocalBusiness`/`RoofingContractor`
  schema must use the **real new logo** in its `logo` field. Do not repeat
  `prepare-site.js:52`'s jobsite-photo-as-logo bug.
- **Prompt 8 (images):** the two heavy backgrounds (`background.png` 1.9 MB,
  `background2.png` 1.3 MB) are the same files that broke the build in §3 above.
  When they land in `public/images/`, the `@source` scoping stays necessary
  regardless.
