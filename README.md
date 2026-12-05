# ReseñasEnUnMomento

Website for **ReseñasEnUnMomento**, a small one-person service in Murcia (Spain) that helps local businesses (bars, hair salons, shops) get more Google reviews.

The product is an NFC plaque: a customer taps it with their phone and it opens the business's Google review page. There is also a monthly plan that includes the plaque, review replies and Google Business Profile optimisation.

Live site: https://resenasenunmomento.vercel.app

## Status

Early stage. I started visiting businesses in November 2026. The site is set to `noindex` until the legal pages are reviewed and the business has its own domain. Missing business details show as `[PENDIENTE]` and are listed in `DATOS-PENDIENTES.md`.

## Stack

- [Astro](https://astro.build) (static output)
- Tailwind CSS v4
- `@astrojs/sitemap`
- GSAP and Lenis for scroll effects
- Self-hosted fonts (Fontsource), no third-party cookies
- Deployed on Vercel (auto-deploy from `main`)

The contact form has no backend: it builds a message and opens WhatsApp.

## Run it locally

Requires Node.js 23 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build
npm test
npm run pendientes # lists missing business details
```

## Structure

- `src/data/negocio.ts`: all business data (prices, contact, service terms)
- `src/components/`: page sections
- `tests/`: tests for prices and service texts
- `marca/`: logo and share image sources

## About

Built by Daniel Sánchez, a Sports Science student, with help from Claude Code. Site copy is in Spanish.
