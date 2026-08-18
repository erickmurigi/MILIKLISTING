# Milik Listings

Public, SEO-facing marketplace for vacant rental units managed on Milik. A standalone Next.js app (App Router) — separate repo from the main Milik PMS monorepo so it can be deployed and scaled independently, and so its dependency footprint never touches the main system.

It talks to `MilikApi` exclusively through the unauthenticated `/api/public/listings/*` endpoints — no shared database access, no shared auth.

## Stack

- Next.js (App Router, server components) — server-rendered for search-engine indexing, which a client-only SPA can't give listing pages.
- Tailwind CSS
- No client-side state library — search/filter state lives entirely in the URL query string.

## Local development

```bash
npm install
cp .env.local.example .env.local   # point NEXT_PUBLIC_API_URL at your local MilikApi
npm run dev
```

Requires `MilikApi` running locally (default `http://localhost:8800/api`). CORS is already open to any `http://localhost:*` origin in the API's non-production config, so no backend changes are needed for local dev.

## Deploying

Set `NEXT_PUBLIC_API_URL` to the production MilikApi URL. On the API side, add this site's production domain to `MilikApi`'s `allowedOrigins` (see `server.js` — driven by env config), since production CORS is a strict allowlist.

## Pages

- `/` — search/browse (`app/page.js`), filters via GET query string, SSR from `GET /api/public/listings`
- `/listings/[id]` — listing detail + inquiry form (`app/listings/[id]/page.js`), SSR from `GET /api/public/listings/detail/:id`, submits leads via `POST /api/public/listings/leads`

## What's not built yet

- Paid "featured" placement gating (Company-side subscription billing — Phase 2 of the marketplace roadmap, not yet built on the API either)
- Self-serve submission flow for non-Milik-user landlords (Phase 3)
- Map/radius search (would need geocoding — `nearbyPoints` today are free-text, not geocoded)
