# Safar — System Architecture

Safar is a complete travel-company system: public storefront, customer
accounts with live booking tracking, a staff admin dashboard, a validated
backend API, a Postgres database with row-level security, and an AI
assistant grounded on the live catalogue. Everything runs on free tiers
with no card on file.

**Live:** https://safar-inky.vercel.app

## System diagram

```mermaid
flowchart TB
    subgraph Client["Browser"]
        SPA["React SPA (Vite + Tailwind)<br/>Storefront · Booking · My Trips · Admin · AI chat"]
    end

    subgraph Vercel["Vercel (free tier)"]
        CDN["Static hosting / CDN"]
        API["Serverless API layer<br/>/api/bookings · /api/enquiries<br/>/api/newsletter · /api/chat · /api/health"]
    end

    subgraph Supabase["Supabase (free tier)"]
        AUTH["Auth<br/>Google OAuth · Email OTP"]
        DB[("Postgres + RLS<br/>packages · bookings<br/>enquiries · newsletter")]
        RT["Realtime<br/>booking status push"]
    end

    GROQ["Groq API<br/>gpt-oss-20b"]
    FS["FormSubmit<br/>email alert"]
    WA["WhatsApp<br/>human handoff"]

    SPA --> CDN
    SPA -->|"fetch + JWT"| API
    SPA -->|"sign in"| AUTH
    SPA -->|"own bookings (RLS)"| DB
    RT -->|"status change"| SPA
    API -->|"service role (server only)"| DB
    API -->|"verify JWT"| AUTH
    API -->|"catalogue-grounded prompt"| GROQ
    SPA --> FS
    SPA --> WA
```

## Layers

| Layer | Tech | Responsibility |
|---|---|---|
| Frontend | React, Vite, Tailwind CSS | Storefront, booking flow, My Trips, admin UI, AI chat widget |
| API | Node serverless functions (Vercel) | Validation, auth checks, server-side pricing, rate limiting, AI proxy |
| Database | Supabase Postgres | Packages, bookings, enquiries, newsletter; RLS on every table |
| Auth | Supabase Auth | Google OAuth + email OTP; JWT sessions |
| AI | Groq (gpt-oss-20b) | Catalogue-grounded travel assistant |
| Notifications | FormSubmit email, WhatsApp deep links | Staff alert per booking; human handoff |

The API layer follows a controller/service split familiar from Spring Boot:
`api/*.js` are controllers; `lib/server/` holds cross-cutting concerns —
`validate.js` (DTO validation + honeypot), `errors.js` (structured error
shape), `rateLimit.js` (per-IP limiter), `supabaseAdmin.js` (privileged DB
client).

## Key design decisions

### 1. Persist first, notify second
A booking is written to Postgres through the API before any email is sent.
Email (FormSubmit) is only a staff alert. If the database write fails, the
customer sees an honest failure panel with a WhatsApp fallback — the UI
never shows a fake confirmation. (This replaced an email-only flow where a
hung email endpoint silently lost bookings.)

### 2. The server never trusts the client
Booking price is recalculated server-side from the package row in the
database. A request claiming `total: 1` still books at the real price.
All inputs are validated server-side with field-level errors:
`{ error: { code, message, fields } }`.

### 3. Anonymous writes are locked down
The public (publishable) key can only read active packages. All inserts go
through the API using the service-role key, which exists only in Vercel
environment variables — never in frontend code, the repo, or chat.
Verified: direct insert with the public key returns 401.

### 4. Accounts at the point of commitment
Browsing is guest-friendly. Booking requires sign-in (Google or email OTP
in a modal, returning to the exact context), so every booking belongs to a
customer who can track it in **My Trips** — status timeline
(requested → contacted → confirmed → advance paid → completed), full
details, and live updates via Supabase Realtime when staff change status.

### 5. Row-Level Security is the real authorization
- Customers: `auth.uid() = user_id` — can read only their own bookings.
- Admin: exactly one staff email (`krishnalatwal.official@gmail.com`)
  checked in RLS policies; the admin UI additionally guards non-staff
  accounts with a "Staff only" screen.
- "Authenticated" is never treated as "admin" — with customer accounts,
  that distinction is the whole security model.

### 6. AI grounded on live data, key server-side
`POST /api/chat` loads active packages from the database and builds the
system prompt from them, so the assistant quotes real prices and links to
real package pages instead of hallucinating. The Groq key lives only in
server environment variables; the endpoint is rate-limited. A WhatsApp
handoff with conversation context is always one tap away.

### 7. Health endpoint as an operational contract
`GET /api/health` reports API status, database reachability, and whether
privileged DB access is configured — enough to diagnose deployment issues
(missing grants, wrong keys) without exposing secrets.

## API reference

| Endpoint | Method | Auth | Purpose |
|---|---|---|---|
| `/api/health` | GET | — | Status, DB check, privileged-access flag |
| `/api/bookings` | POST | Customer JWT | Create booking (server-priced, user-stamped) |
| `/api/enquiries` | POST | — (honeypot + rate limit) | Lead capture |
| `/api/newsletter` | POST | — (honeypot + rate limit) | Newsletter signup |
| `/api/chat` | POST | — (rate limit) | AI assistant, catalogue-grounded |

## Data model

```mermaid
erDiagram
    AUTH_USERS ||--o{ BOOKINGS : "places"
    PACKAGES ||--o{ BOOKINGS : "booked as"
    BOOKINGS {
        uuid id
        text reference UK
        uuid user_id FK
        text package_slug
        date departure_date
        int travellers
        int price_per_person
        int total
        text status
    }
    PACKAGES {
        uuid id
        text slug UK
        text title
        int price
        int duration_days
        boolean active
    }
    ENQUIRIES {
        uuid id
        text name
        text phone
        text status
    }
```

Full schema, grants, and RLS policies: [`schema.sql`](./schema.sql).
Note the lesson baked into it: on newer Supabase projects, table grants
must be issued explicitly for `anon`, `authenticated`, **and**
`service_role` — RLS policies alone are not enough.

## Security summary

- Service-role and Groq keys: server environment only.
- Publishable key is public by design; RLS + revoked anon writes bound it.
- JWT verified server-side on every booking; user identity stamped from
  the token, never from the request body.
- Honeypot fields + per-IP rate limiting on public endpoints.
- Structured errors; no stack traces or secrets in responses.
- One-admin model today; role-based staff access (BD / marketing / dev)
  is the documented next step.

## Running it

```bash
npm install
npm run dev     # frontend
npm run build   # production build
```

Environment variables (Vercel): `SUPABASE_SERVICE_ROLE_KEY`, `GROQ_API_KEY`.
Frontend Supabase URL + publishable key have safe fallbacks in
`src/lib/supabase.js` and can be overridden by env vars.
Database setup: run [`schema.sql`](./schema.sql) in the Supabase SQL editor.
