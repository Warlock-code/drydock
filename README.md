# Drydock

Drydock is an independent software studio for focused tools that solve expensive, repetitive business problems. DisputeShield is the first live product.

## Run locally

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and set the server-side Supabase URL, service-role key, and admin password. Keep the service-role key private; never rename it with a `NEXT_PUBLIC_` prefix or commit real credentials.

## Problem requests

Visitors can propose a problem at `/problem-requests`. Requests are validated by the `/api/problem-requests` route and inserted into the `public.problem_requests` Supabase table. Apply [`supabase/migrations/20261202140000_problem_requests.sql`](./supabase/migrations/20261202140000_problem_requests.sql) to the Supabase project before enabling submissions. The private request inbox is at `/admin/requests`.

The database insert uses the service-role key on the server only. If Supabase is not configured or rejects an insert, the form reports that it could not save the request instead of showing a false success.

## Adding products

The homepage portfolio and `/offers` are generated from [`lib/catalog.ts`](./lib/catalog.ts). Add new products there with a unique slug and status, then create the matching product page under `app/tools/<slug>/page.tsx`. Keep products marked `QUEUED` until they are actually available; queued concepts are shown as discovery work, not as live offers.

## Checks

```bash
npm run lint
npm run build
```
