# Safar — Travel Co.

A travel company website for small-group journeys across India and beyond:
Himalaya, Kerala, Rajasthan, Goa, Bali, Dubai and Thailand.

Built as a portfolio project by [Krishna Latwal](https://github.com/krishnalatwal).
Safar is a demo company — the destinations, itineraries and prices are
realistic, but no actual bookings are taken.

**Live demo:** https://safar-inky.vercel.app

## Status

Deployed on Vercel (free tier) since December 2026. The live deployment
runs without the optional Supabase backend configured, so packages come
from the code in `src/data/` and booking/enquiry submissions are delivered
by email; the admin dashboard and database activate once Supabase is
connected (steps below). The phone/WhatsApp number shown on the site is
still a placeholder. Content today: 7 destinations, 7 packages and
6 travel stories.

## Features

- **Home** — full-bleed hero, featured destinations in an editorial layout,
  why-travel-with-us, popular packages, traveller testimonials, latest
  travel stories, newsletter signup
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
- **Travel Stories** — a small blog: guides and tips from the trip leaders,
  each linked to the journey behind the story
- **Newsletter** — “The slow letter” signup in the footer and on Home
- **WhatsApp button** — floating chat button on every page (placeholder
  number; swap it in `src/components/WhatsAppButton.jsx` and the footer)
- **About, FAQ, Gallery** — company story and team, an accordion of real
  traveller questions, and a photo gallery with a keyboard-friendly lightbox
- **EN / हिन्दी toggle** — navigation, buttons, headings, form labels and
  footer in English or Hindi (package/story content stays English);
  choice persists in `localStorage`
- **PWA** — installable, with a hand-rolled service worker caching the app
  shell for offline browsing (see the icon note below)
- **SEO** — per-page titles/descriptions, Open Graph tags, `robots.txt`,
  `sitemap.xml`
- **Optional Supabase backend + admin dashboard** — see below. The site
  works fully without it
- Mobile-first responsive design; warm editorial look (Fraunces + Outfit +
  Noto Sans Devanagari, deep teal / sand / terracotta)

## Tech stack

- React 19 + Vite
- Tailwind CSS 4
- React Router
- Optional: Supabase (Postgres + Auth) via `@supabase/supabase-js`,
  lazy-loaded only when configured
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
   (`package.json` lives there). No environment variables needed for the
   basic site.
4. Deploy — `vercel.json` already handles SPA routing, so deep links like
   `/packages/kerala-backwaters` work on refresh.
5. `public/sitemap.xml` and `public/robots.txt` already point at the live
   domain (https://safar-inky.vercel.app). If you deploy under a different
   domain, update both files to match.

## Connect Supabase (optional backend)

Without Supabase, enquiries/bookings arrive by email and packages come from
the code — and `/admin` shows these same steps. Connect the free backend
and you additionally get: enquiries, bookings and newsletter signups saved
to a database, packages served from the DB, and an admin dashboard at
`/admin` (inbox + status tracking + package title/price editing).

1. **Create a free Supabase project** at [supabase.com](https://supabase.com)
   (free tier, no card). Name it `safar`, choose the **Singapore** region,
   and save the database password somewhere safe.
2. **Run the schema:** in the Supabase dashboard open **SQL Editor → New
   query**, paste the whole [`schema.sql`](schema.sql) from this repo, and
   click **Run**. It creates the `enquiries`, `bookings`, `packages` and
   `newsletter_signups` tables, enables Row Level Security (public may only
   submit forms and read active packages; only your admin login can read
   the inbox or edit packages), and seeds the 7 packages. Re-running it is
   safe and won't overwrite later edits.
3. **Create your admin login:** Supabase → **Authentication → Users → Add
   user**, with your email and a strong password. While there, turn **off**
   “Allow new users to sign up” under **Authentication → Providers → Email**
   so nobody else can register.
4. **Add the env vars in Vercel:** Supabase → **Settings → API** shows your
   Project URL and anon/publishable key. In Vercel → project **Settings →
   Environment Variables**, add:
   - `VITE_SUPABASE_URL` — the Project URL
   - `VITE_SUPABASE_ANON_KEY` — the anon/publishable key

   ⚠️ Never use the service-role/secret key in the frontend — it bypasses
   Row Level Security. The anon key is safe because RLS decides what it
   may do. (For local dev, copy `.env.example` to `.env` instead.)
5. **Redeploy** (Vercel → Deployments → ⋯ → Redeploy), then open `/admin`
   and sign in. New enquiries/bookings will appear there as well as in
   your email, and package edits go live on the next page load.

## PWA icon note

The repo contains no binary files, so the app icon is an SVG
(`public/icon.svg`). That works as a favicon and in most install flows,
but some browsers want PNG icons (192×192 and 512×512) before offering an
install prompt. To add them later: export `icon.svg` to PNG at those sizes,
drop the files in `public/`, and add them to `public/manifest.webmanifest`.

## Project structure

```
schema.sql              Supabase schema + RLS policies + package seed (optional backend)
public/                 manifest, service worker, icon, robots.txt, sitemap.xml
src/
  data/travel.js        destinations, packages, reviews, testimonials (single source of truth)
  data/stories.js       travel stories (blog) content
  lib/store.jsx         currency + wishlist + language + package catalogue state
  lib/i18n.js           EN / हिन्दी UI strings
  lib/supabase.js       optional backend client (env-gated, lazy-loaded)
  lib/seo.js            per-page title/meta hook
  components/           Header, Footer, shared UI, Newsletter, WhatsAppButton
  pages/                Home, Destinations, Packages, PackageDetail, Booking, Saved,
                        Enquiry, Stories, StoryDetail, About, Faq, Gallery, Admin
  App.jsx               routes
  index.css             Tailwind theme (colours + fonts)
```
