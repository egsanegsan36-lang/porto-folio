# Notes for future sessions

Non-obvious things about this repository (manifests and README cover the rest).

## Runtime

- Everything runs through `docker-compose.base44.yml` on `node:22-bookworm-slim`.
  Dependencies are installed **at container start** into the `node_modules`
  volume; there is no image build step, so `docker compose up -d` is enough
  after a `package.json` change (the install re-runs automatically).
- SQLite database and uploads live in the `app_data` volume (`/app/data`).
  Deleting that volume wipes projects, settings and messages.
- `next dev` watches the bind mount; polling env vars are already set. If hot
  reload stalls, restart the `web` service.
- Health: `GET /api/health` returns `{ok:true}` only when SQLite answers.

## Preview / host gating

- `next.config.mjs` appends `3000-$BASE44_PUBLIC_HOST_SUFFIX` to
  `allowedDevOrigins` **only** when `BASE44_PREVIEW_MODE === "1"`. Without that
  variable the list is empty and normal dev behaviour is unchanged.
- `middleware.ts` redirects `/` and any unprefixed path to `/fa`. Do not add a
  root `app/layout.tsx` — the root layout lives at `app/[locale]/layout.tsx`,
  which is why every page route must stay inside a locale segment (API routes
  are exempt).

## Data

- `lib/seed.ts` seeds six demo projects, one education entry and default
  settings **only when the tables are empty**. Editing a demo project from the
  studio sets `demo = 0`, which removes the "Demo" badge.
- Content is bilingual via `*_fa` / `*_en` columns; `lib/data.ts` is the only
  place that touches SQL.
- Testimonials render only when rows exist — never seed fake ones.

## Studio

- `/fa/admin` or `/en/admin`; password from `ADMIN_PASSWORD`
  (dev default `changeme-ehsan` in `.env.base44-defaults`).
- Session cookie is HMAC-signed with `AUTH_SECRET`; every `/api/admin/*` route
  calls `requireAdmin()`.
- Uploads: images + PDF, max 8 MB, random filenames, served by
  `/api/uploads/[name]` with `nosniff`.

## Checks

- No test runner is configured. Verify with:
  - `docker compose -f docker-compose.base44.yml ps` (health)
  - `curl -s localhost:3000/api/health`
  - `curl -s localhost:3000/fa | head` and `/en`
  - Type check inside the container: `docker compose exec -T web npx tsc --noEmit`
