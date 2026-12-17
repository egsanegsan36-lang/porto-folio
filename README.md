# EHSAN RAHRO — portfolio

A bilingual (Persian / English) personal portfolio with two art-directed themes, a
real project-management backend, and a content model designed for a later move to
WordPress.

- **Public site** — `/fa` (default) and `/en`: hero, about, technology journey,
  selected projects, skills, process, education & experience, services, optional
  testimonials, contact form, footer.
- **Projects** — `/fa/projects` with search, category filters and sorting;
  `/fa/projects/:slug` detail pages.
- **Admin** — `/fa/admin` (or `/en/admin`): create, edit, reorder and delete
  projects, skills, journey entries, process steps, services, education, experience
  and testimonials; edit profile/contact details; upload images; read the inbox.

## Run it

```bash
docker compose --project-name app --project-directory "$BASE44_PROJECT_ROOT" \
  -f "$BASE44_CONFIG_ROOT/docker-compose.base44.yml" up -d --build
```

- Web (Vite): <http://localhost:3000>
- API (internal): `http://api:4000`, proxied by the web server at `/api`

## First login

Open `/fa/admin`. The first visit asks you to **create the admin password**
(minimum 8 characters) — nothing is preconfigured and only a `scrypt` hash is
stored. If you set an `ADMIN_PASSWORD` environment secret instead, that value is
used to sign in.

## Content

Seed content lives in `server/content/*.json` and is imported into SQLite the first
time the database is empty. After that, edit everything from the admin panel — the
files are only the starting point, not the live source.

Project entries shipped with the repository are **demonstration content**: they are
marked with a "Demo" badge and never claim client work. Replace or delete them.

## Documentation

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — stack, data model, API, auth, i18n, theming
- [`docs/WORDPRESS-MIGRATION.md`](docs/WORDPRESS-MIGRATION.md) — post types, ACF mapping, Elementor templates, Polylang

## Notes

- Portrait and project covers are replaceable: upload a real image in
  **Admin → Profile & contact** (portrait) or per project (cover/gallery). Until
  then the site renders an art-directed monogram plate rather than a stock photo.
- "Download CV" opens the resume page and its print-to-PDF dialog — there is no
  hidden PDF to keep in sync.
- Messages sent through the contact form are stored in the admin inbox.
- Skill levels are words (`Exploring`, `Learning`, `Comfortable`, `Confident`), never
  invented percentages.
