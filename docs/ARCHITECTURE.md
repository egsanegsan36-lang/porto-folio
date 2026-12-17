# Architecture

A bilingual (Persian / English), two-theme portfolio for **Ehsan Rahro**, built as a
small fullstack application so the content is real data rather than hardcoded markup.

The guiding constraint is the planned migration to WordPress: everything the owner
edits is stored as **structured JSON documents**, never as rendered HTML, and the
interface is a thin presentation layer over that data.

```
.
├── server/                  Content API (Express + SQLite)
│   ├── content/             Seed content, one JSON file per collection
│   │   ├── profile.json     Identity, bio, contact details, social links
│   │   ├── projects.json    Portfolio entries (bilingual, taxonomy-shaped)
│   │   ├── skills.json      Skills with word-based levels
│   │   ├── journey.json     Technology timeline
│   │   ├── process.json     Five work stages
│   │   ├── services.json    Capabilities
│   │   ├── education.json   Education entries
│   │   ├── experience.json  Experience entries
│   │   └── testimonials.json (empty by design — section hides itself)
│   └── src/
│       ├── index.js         HTTP routes, validation, uploads, sitemap
│       ├── db.js            SQLite schema, seeding, queries
│       ├── schema.js        Field definitions for every collection (single source of truth)
│       └── auth.js          scrypt password, HMAC session cookie, guards
└── web/                     Front end (React + Vite)
    ├── public/fonts/        Self-hosted Inter, Syne, Vazirmatn (woff2)
    └── src/
        ├── pages/           Home, About, Projects, ProjectDetail, Resume, Contact, Admin, NotFound
        ├── components/      Header, Footer, Hero, Portrait, sections, UI primitives, admin
        ├── lib/             i18n, theme, content provider, api client, SEO, reveal hook
        └── styles/          tokens.css (themes) → base.css → sections.css → admin.css
```

## Why this shape

| Concern | Decision | Reason |
| --- | --- | --- |
| Backend | Express + SQLite (`better-sqlite3`) | Zero external services, one file of state, trivially exportable |
| Content format | JSON documents in `items` / `settings` | Maps 1:1 to WordPress post meta and ACF fields |
| Front end | React + Vite, no UI framework | Full control over the editorial design; no lock-in |
| Styling | Plain CSS with custom properties | Theme tokens and typography live in one file, like `theme.json` |
| i18n | Locale-prefixed routes (`/fa`, `/en`) + `{ fa, en }` content values | Real URLs per language, correct `lang`/`dir`, easy Polylang mapping |
| Motion | CSS transitions + IntersectionObserver | Fast, no animation library, respects `prefers-reduced-motion` |

## Data model

SQLite tables (created automatically on first boot):

| Table | Purpose |
| --- | --- |
| `items` | Every collection row: `id`, `collection`, `data` (JSON), `sort` |
| `settings` | Singleton documents; currently `profile` |
| `messages` | Contact form inbox |
| `admin` | Single admin credential (`scrypt` salt + hash) |

`server/src/schema.js` defines, for each collection, the field list used by **both**
the API validator and the admin form renderer. Adding a field is a one-line change
there and it appears in the editor automatically.

Field types: `i18n`, `i18n-textarea`, `i18n-lines`, `text`, `slug`, `url`, `select`,
`boolean`, `list`, `image`, `images`, `pairs`.

### WordPress mapping (summary)

| Here | WordPress |
| --- | --- |
| `items` where `collection = 'projects'` | Custom post type `project` |
| `category` | Taxonomy `project_category` |
| `tech[]` | Taxonomy `tech` |
| `status` | Taxonomy `project_status` (or post status) |
| `featured`, `demo`, `year`, `liveUrl`, `repoUrl`, `cover`, `gallery` | Post meta / ACF fields |
| `title`, `summary`, `description` (`{fa,en}`) | Translated post fields (Polylang / WPML) |
| `settings.profile` | ACF options page |
| `journey`, `services`, `testimonials`, `education`, `experience` | Further CPTs or repeaters |
| `messages` | Flamingo / CF7 entries, or a small custom table |

See `docs/WORDPRESS-MIGRATION.md` for the full procedure.

## API

| Method | Path | Auth | Notes |
| --- | --- | --- | --- |
| GET | `/api/health` | – | Health probe |
| GET | `/api/content` | – | Whole public payload in one request |
| GET | `/api/projects`, `/api/projects/:slug` | – | Portfolio entries |
| POST | `/api/contact` | – | Validates, stores in `messages`, throttled per IP |
| GET | `/api/auth/status` | – | `{ needsSetup, authenticated }` |
| POST | `/api/auth/setup` | – | One-time: creates the admin password (min 8 chars) |
| POST | `/api/auth/login` / `logout` | – | Sets/clears the session cookie |
| POST | `/api/admin/password` | session | Change password (requires current one) |
| GET | `/api/admin/schema` | session | Collections + settings field definitions |
| GET | `/api/admin/overview` | session | All content + inbox + counts |
| POST/PUT/DELETE | `/api/admin/items/:collection[/:id]` | session | Generic CRUD |
| POST | `/api/admin/items/:collection/reorder` | session | `{ ids: [...] }` |
| PUT | `/api/admin/settings/:key` | session | Profile & contact |
| POST | `/api/admin/upload` | session | Multipart image, max 8 MB, images only |
| GET/DELETE | `/api/admin/messages[/:id]` | session | Inbox |
| GET | `/sitemap.xml` | – | Both languages + every project |

## Authentication

- No password ships with the code. On first visit `/fa/admin` (or `/en/admin`)
  offers a one-time **create password** form; only a `scrypt` hash is stored.
  `ADMIN_PASSWORD` can bootstrap the credential if you prefer to set it by env.
- Sessions are stateless HMAC-SHA256 tokens in an `httpOnly`, `SameSite=Lax`
  cookie (7 days). The signing key is generated once into `/data/auth-secret`.
- Login and contact endpoints are rate-limited in memory.
- The admin API is guarded server-side; the UI only renders after
  `GET /api/auth/status` confirms a valid session, so nothing administrative is
  reachable by ordinary visitors.

## Bilingual system

- Routes: `/fa/...` (default) and `/en/...`; the root redirects to the remembered
  language, defaulting to Persian.
- `I18nProvider` sets `<html lang dir>`, exposes `L()` (pick a language from a
  `{fa,en}` object), `lines()`, `n()` (Latin → Persian digits) and `switchTo()`,
  which swaps the locale segment of the current URL without losing the page.
- Layouts use logical properties (`inset-inline-start`, `margin-inline`, grid order)
  so RTL is a true mirror, not a right-aligned copy.
- Typography switches family per language: Syne/Inter for English, Vazirmatn for
  Persian, with adjusted line-height and tracking.

## Theming

`web/src/styles/tokens.css` holds both palettes as `[data-theme='dark']` and
`[data-theme='light']` custom-property sets (canvas, surfaces, ink, muted, accent,
lines, card gradient, shadows, plate). Components only ever use the tokens, so the
two themes are two art directions of the same brand rather than an inversion.

The toggle performs a radial **view-transition wipe** from the button position when
the browser supports it (and reduced motion is not requested), otherwise it swaps
instantly. The choice is persisted in `localStorage`.

## Local development

```bash
# both services (API + web) from the repository root
docker compose --project-name app --project-directory "$BASE44_PROJECT_ROOT" \
  -f "$BASE44_CONFIG_ROOT/docker-compose.base44.yml" up -d --build

curl -I http://localhost:3000/fa        # web
curl    http://localhost:3000/api/content
```

- `web` runs Vite on port 3000 and proxies `/api` and `/sitemap.xml` to `api:4000`,
  so the browser only ever sees one origin (session cookies stay first-party).
- `api` runs `node --watch`; `web` hot-reloads modules. No rebuild needed for edits.
- Database and uploads live in the `api_data` volume (`/data`), outside the repo.
- Reseed from scratch (destructive): remove the `api_data` volume.

## Accessibility & SEO

Skip link, semantic landmarks, 44px minimum hit areas, visible red focus rings,
`aria-current`/`aria-expanded`/`aria-pressed` on toggles, labelled form fields with
`aria-invalid` and error descriptions, keyboard-closable mobile menu, alt text on
images, `prefers-reduced-motion` honoured throughout.

Each page sets title, description, canonical, `og:*`, `hreflang` alternates for
`fa`/`en`/`x-default`, and the admin route is `noindex`. `/sitemap.xml` is generated
from the database.
