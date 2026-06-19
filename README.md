# Hanoi: One Month

A single-page, shareable plan for a one-month Hanoi trip for two — flights, stays,
the weekly work/explore rhythm, weekends, budget and a pre-flight checklist. Built
with **Astro** (static, near-zero JS), hand-written CSS, and a fully data-driven
content layer.

## Run locally

```bash
npm install
npm run dev      # → http://localhost:4321
```

```bash
npm run build    # static output to /dist
npm run preview  # serve the built site
```

## Edit the content

**Everything is data.** No prices or links are hard-coded in components — change a
value in one JSON file and it updates everywhere.

| File | What it controls |
|------|------------------|
| `src/data/trip.json` | Title, tagline, **trip dates**, hero facts |
| `src/data/flights.json` | Flight card + Google Flights / VietJet links |
| `src/data/stays.json` | The 4 Airbnb cards (badges, features, URLs, photos) |
| `src/data/orientation.json` | "Minutes from home" list |
| `src/data/week.json` | The week-rhythm ribbon (per-day him/her) |
| `src/data/wellness.json` | Pilates / yoga / onsen studios |
| `src/data/food.json` | Beef sources + delivery apps |
| `src/data/weekends.json` | The 4 weekend trips + booking links |
| `src/data/shopping.json` | Malls + silk/markets |
| `src/data/solo.json` | Solo experiences, priced |
| `src/data/budget.json` | The ledger (living costs + big rocks + total) |
| `src/data/decision.json` | Extend-vs-HCMC fork |
| `src/data/logistics.json` | Pre-flight checklist |

**Change the trip dates in one place:** edit `dates.checkIn` / `dates.checkOut` /
`adults` in `src/data/trip.json`. The Airbnb links auto-append those dates
(`src/lib/airbnb.js`) so every listing opens pre-filled.

**Design tokens** (palette + type) live in `src/styles/tokens.css`; shared styles in
`src/styles/global.css`. Each component carries its own scoped CSS.

## Enhancements baked in

- **Mark as booked** — weekend cards + checklist persist their ticks in
  `localStorage` (`hanoi-booked-v1`), so they survive a refresh.
- **Pre-filled Airbnb dates** — listings open with our dates + 2 guests.
- **OpenGraph / share image** — `public/og.png` (regenerate from `public/og.svg`
  with `sharp`; see below). Link previews nicely in WhatsApp/iMessage.
- **Print / Save as PDF** — the nav "Save PDF" button (and a print stylesheet)
  produce a clean one-pager.
- **Scroll-reveal** via a single IntersectionObserver; respects
  `prefers-reduced-motion`.

### Regenerate the OG image

```bash
node -e "require('sharp')('public/og.svg',{density:150}).resize(1200,630).png().toFile('public/og.png')"
```

## Deploy

Static `/dist` — deploys to any static host.

- **Cloudflare Pages / Netlify / Vercel:** connect the GitHub repo, framework
  preset **Astro**, build `npm run build`, output dir **`dist`**. Auto-deploys on
  push to `main`.
- Set the final URL in `astro.config.mjs` (`site:`) and `public/robots.txt` so
  canonical + OG tags resolve absolutely, then rebuild.

## Notes on data accuracy

Prices are labelled as ranges/estimates — they confirm at checkout. Weekend 2
(Ninh Bình / Tràng An) and weekend 3 (Lan Ha / Ha Long day cruise) are pinned to
specific GetYourGuide products; Sapa stays a search link. Map links are Google Maps
searches, not fixed place IDs.
