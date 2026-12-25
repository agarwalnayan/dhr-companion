# DHR Companion

An offline-first heritage companion for tourists riding the Darjeeling Himalayan Railway (DHR). Built with React + Vite, a PWA shell, and an honest on-device/local AI layer.

**Live:** [https://dhr-companion.vercel.app](https://dhr-companion.vercel.app) *(deployment check — see note below)*

## What it does

A pocket guide through the Himalayas that works without a network connection:

- **Quick Discoveries** — learn about Batasia Loop, Ghum, Z-Reverses, the B-Class steam locomotive and UNESCO 1999
- **Demo Journey** — follow a guided journey along the railway line
- **Ask DHR** — ask about stations, loops and railway history; answers come from on-device AI (Chrome Prompt API when available) with a local knowledge fallback, never invented facts
- **Use My Location** — geolocation finds the nearest stop on the line, or shows "outside route" when you're not near it
- **Language switcher** — English, Hindi, Nepali and Bengali UI translations (AI answers stay in English/local-knowledge language)
- **Offline ready** — PWA with service worker, works offline after first visit
- **Demo journey panel** — explore stops even when location services are unavailable

## Tech stack

**Frontend:** React, Vite, Tailwind CSS, Lucide React

**PWA:** vite-plugin-pwa with service worker, workbox precaching, web app manifest

**AI:** Chrome on-device Prompt API (`window.LanguageModel`) with a grounded local retrieval fallback — the UI always tells you which mode produced the answer

**Languages:** en / hi / ne / bn (UI translations only)

## Project structure

```text
src/
  components/  Navigation, OfflineIndicator, LanguageSwitcher, DemoJourneyPanel, LocationBadge
  pages/       Home, Journey, AskDHR
  data/        dhrKnowledge.js (railway facts), translations.js (en/hi/ne/bn)
  services/    aiService.js (on-device AI + local fallback), geolocation.js, retrieval.js
  assets/      hero.png, react.svg, vite.svg
  public/      icons/icon.svg (PWA manifest icon), favicon.svg
vite.config.js # React + VitePWA plugin config
```

## Run locally

```bash
npm install
npm run dev      # Vite dev server
npm run build    # static production build -> dist/
npm run preview  # preview the production build
```

PWA is enabled in dev (`devOptions.enabled: true`), so you can test offline behavior locally.

## Deployment notes

- **Vercel:** import the repo, framework preset is Vite, output directory is `dist/`, SPA rewrites are handled by `vercel.json`
- **GitHub Pages / Cloudflare Pages:** point at the `dist/` folder after `npm run build`
- **Homepage URL:** if the `https://dhr-companion.vercel.app` deployment is removed or moved, clear the repo's homepage field in GitHub settings so the link isn't broken
