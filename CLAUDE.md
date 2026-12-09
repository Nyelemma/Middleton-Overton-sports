# Middleton & Overton Sports FC

Next.js 16 (App Router, fully static) rebuild of middletonandovertonsportsfc.com, built from the premium
website toolkit (C:\Users\mikey\website-toolkit). Deployed on Vercel.

## Deploying
Vercel project `middleton-overton-sports-fc` (team `nyelemmas-projects`) is Git-connected with
**production branch `redesign-2026`**: push to it to publish (no `vercel deploy` needed). `main` is the
retired static site; never merge into or push to it without the user's say-so.

## Content rule (most important)
The original static site (branch `main`, GitHub Pages) is the source of truth. Club facts, names, dates,
history, links and copy are copied verbatim into:
- `src/site.ts` — club details, links, nav, sponsors, sponsor payment links, FA Full-Time widget codes
- `src/content/history.ts` — names, grounds, team numbers, honours (inconsistencies intentional)
- `src/content/home.tsx` — FAQ + home JSON-LD
- `src/content/squad.json` — the squad (name, group, positions, sponsors, photo, Full-Time name).
  The CLUB edits this in Pages CMS (`.pages.yml`, photos → public/images/players); every save commits
  to GitHub and Vercel deploys. Always `git pull` before touching it. `players.ts` only reads/validates.
- `src/content/player-stats.json` — Full-Time "Player Season Totals" (apps, goals, assists, POTM).
  Rewritten every Sunday 20:00 by the desktop scheduled task `mo-player-stats-weekly`, which reads
  Full-Time in a real browser (Cloudflare blocks server fetches; X-Frame-Options DENY) and runs
  `node scripts/update-stats.mjs <rows.json> <date>`, then builds, commits and pushes.
  Never hand-edit the numbers. Players map to Full-Time by "Last, First" or their `fullTimeName`.
Never reword, correct or invent club information. Change it only when the club asks.

## URLs
Canonical URLs are the original `.html` ones. `next.config.ts` rewrites `/about.html` → `/about` etc.
and 308-redirects the bare paths to the `.html` versions; `/index.html` → `/`. Keep it that way.

## Key pieces
- Intro: `src/components/IntroLoader.tsx` + `src/components/liquid-glass-logo/*` (ReactDrops Liquid
  Glass Logo, ReactDrops Component License: keep the licence headers, don't redistribute as a kit).
  Plays once per browser session, never with reduced motion (`src/lib/intro.ts`).
- League centre: `src/components/FullTimeWidget.tsx` loads The FA Full-Time cs1 embeds sequentially and
  only restyles the injected tables. Data is never copied onto the site.
- Contact form: mailto, switched off until `site.contactEmail` is set (same as the original).
- Brand tokens: `src/app/globals.css` (@theme). Claret #7a1028 / #9e1535, sky #00a8e6, ink #0b0a0c.
  Fonts: Archivo Variable (width axis for condensed display) + Instrument Serif.

## Toolkit
- Vendored in `src/toolkit` (import as `@toolkit/...`). Add more: `npm run add -- <name> --to "<this folder>"`
  from the toolkit folder. Catalogue: C:\Users\mikey\website-toolkit\documentation\CATALOGUE.md
- Import GSAP only from `@toolkit/animations/gsap/gsap`. Smooth scrolling via `<SmoothScroll>` in the layout.
