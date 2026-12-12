# Safar — Travel Co.

A travel company website for small-group journeys across India and beyond:
Himalaya, Kerala, Rajasthan, Goa, Bali, Dubai and Thailand.

Built as a portfolio project by [Krishna Latwal](https://github.com/krishnalatwal).
Safar is a demo company — the destinations, itineraries and prices are
realistic, but no actual bookings are taken.

## Features

- **Home** — full-bleed hero, featured destinations in an editorial layout,
  why-travel-with-us, popular packages, traveller testimonials
- **Destinations** — 7 destinations with photos, best season and starting
  prices, filterable by India / International
- **Packages** — 7 ready-made journeys with a detail page each: day-wise
  itinerary, inclusions/exclusions, price per person
- **Enquiry form** — package picker (pre-filled when you arrive from a package
  page), travel dates, traveller count, validation, and delivery by email via
  [FormSubmit](https://formsubmit.co) — no backend needed
- Mobile-first responsive design; warm editorial look (Fraunces + Outfit,
  deep teal / sand / terracotta)

## Tech stack

- React 19 + Vite
- Tailwind CSS 4
- React Router
- Photography from [Unsplash](https://unsplash.com) (hotlinked, no binaries in the repo)

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview   # serve the production build locally
```

## Deploy on Vercel (free)

1. Push this repo to GitHub.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import
   the repository.
3. Framework preset: **Vite**. Root directory: the repository root
   (`package.json` lives there). No environment variables needed.
4. Deploy — `vercel.json` already handles SPA routing, so deep links like
   `/packages/kerala-backwaters` work on refresh.

## Project structure

```
src/
  data/travel.js        destinations, packages, testimonials (single source of truth)
  components/           Header, Footer
  pages/                Home, Destinations, Packages, PackageDetail, Enquiry
  App.jsx               routes
  index.css             Tailwind theme (colours + fonts)
```
