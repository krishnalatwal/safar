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
- **Packages** — 7 ready-made journeys with search and combining filters
  (region, duration, budget, trip type), each with a detail page: day-wise
  itinerary, inclusions/exclusions, group departure dates, traveller reviews
  and price per person
- **Booking flow** — three steps (trip → traveller details → review) with a
  live price summary, progress indicator, and a confirmation screen with a
  booking reference (`SFR-XXXXXX`), delivered by email via
  [FormSubmit](https://formsubmit.co) — no backend needed
- **Wishlist** — heart any package to save it; saved trips live on their own
  page and persist in `localStorage`, with a count in the header
- **Currency toggle** — INR / USD switch in the header (USD at a fixed demo
  rate); every price on the site updates
- **Enquiry form** — for custom trips and questions; package picker
  pre-filled when you arrive from a package page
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
  data/travel.js        destinations, packages, reviews, testimonials (single source of truth)
  lib/store.jsx         currency + wishlist state (localStorage-backed)
  components/           Header, Footer, shared UI (stars, hearts, cards)
  pages/                Home, Destinations, Packages, PackageDetail, Booking, Saved, Enquiry
  App.jsx               routes
  index.css             Tailwind theme (colours + fonts)
```
