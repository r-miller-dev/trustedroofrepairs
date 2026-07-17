# Trusted Roof Repairs

Marketing site for a Colne, Lancashire roofing business. Next.js (App Router)
with a fully static, prerendered output: service pages, per-town service pages,
an area guide, a gallery, reviews, and a Web3Forms-backed quote form.

## Stack

- **Next.js 16** (App Router) + **React 19**
- **Tailwind CSS v4** (via `@tailwindcss/postcss`)
- **TypeScript**
- **sharp** / **exifr** — build-time image pipeline (favicons, gallery + legacy
  photo processing); not runtime dependencies

> **Note for contributors:** this repo pins a specific Next.js version whose APIs
> and conventions can differ from older releases. See `AGENTS.md` — read the
> relevant guide under `node_modules/next/dist/docs/` before writing code, and
> heed deprecation notices.

## Prerequisites

- **Node.js 20+** (Next 16 requirement; developed on Node 24)
- **npm** (a `package-lock.json` is committed)

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values — see below
npm run dev
```

Open http://localhost:3000.

The dev server runs without any env vars set — the contact form degrades to a
"call us instead" message and analytics stays silent — so you can start
immediately and add keys when you need those paths to work.

## Environment variables

Both variables are `NEXT_PUBLIC_*`, so they are **public by design** and ship in
the client bundle. Neither is a secret; the real values are committed to
`.env.example` for convenience. Keep any working overrides in an untracked
`.env.local` (already gitignored). Nothing is read from `process.env` outside
these two — there are no server-side secrets in this project.

| Variable | Purpose | Behaviour when unset |
| --- | --- | --- |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Access key for the `/contact` quote form ([web3forms.com](https://web3forms.com)). Must be registered under the same receiving inbox as `contact.email` in `lib/design-tokens.ts`. | Form validates but shows a friendly "call/WhatsApp us" fallback instead of submitting. |
| `NEXT_PUBLIC_GA4_ID` | Google Analytics 4 measurement ID. | No gtag scripts load and nothing is sent — keeps dev/preview traffic out of the property. |

See `.env.example` for the authoritative notes on each.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build (fully prerendered) |
| `npm run start` | Serve the production build locally |
| `npm run lint` | ESLint |
| `npm run format` | Prettier write |
| `npm run format:check` | Prettier check (CI-safe) |
| `npm run brand:icons` | Regenerate favicons/app icons from the brand mark |
| `npm run gallery:photos` | Process gallery source photos → optimised WebP |
| `npm run legacy:images` | Process legacy jobsite photos → optimised WebP |

The three image scripts are **build-time tooling**, run manually when source
assets change; their output is committed under `public/`. They are not part of
`npm run build`.

## Images

Every image rendered through `next/image` is a local asset under `public/`, so
`next.config.ts` intentionally configures **no** remote image hosts
(`images.remotePatterns` / the deprecated `images.domains`). The only
third-party URLs in the app are the Google Maps iframes and the analytics
script, neither of which is a `next/image` source. Don't add a remote host
allow-list unless a genuine remote `next/image` source is introduced — see the
comment in `next.config.ts`.

## Deploying to Vercel

This repo is designed to connect to Vercel as a standard Next.js project. When
you link it in the dashboard:

1. Framework preset is auto-detected as **Next.js**; the default build command
   (`next build`) and output are correct — no overrides needed.
2. Add both environment variables above under **Settings → Environment
   Variables** (Production, and Preview if you want analytics/forms there).
   Copy the values from `.env.example`.
3. Deploy.

No other Vercel configuration is required.

## Project notes

- `CLAUDE.md` / `AGENTS.md` — working agreements and live pre-launch notes.
- `PROJECT-REBUILD-trustedroofrepairs.md` and `docs/` — the staged rebuild log.
