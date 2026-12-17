# Ehsan Rahro — Personal Portfolio

A bilingual (Persian / English), dual-theme, editorial portfolio with a real
content backend and a private studio for managing projects.

**Brand line:** _Turning Curiosity Into Digital Experiences._
**Persian:** «تبدیل کنجکاوی به تجربه‌های دیجیتال»

---

## Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | Next.js 15 (App Router), React 19, TypeScript | Server rendering, file-based routing, easy static export path |
| Styling | Hand-written CSS with design tokens (BEM-ish class names) | No utility-class lock-in; maps directly to Elementor global styles |
| Data | SQLite via `better-sqlite3` | Zero external service, real persistence, trivially exportable |
| Auth | HMAC-signed session cookie (`AUTH_SECRET`) + `ADMIN_PASSWORD` | No third-party dependency, no user table needed |
| Fonts | Inter Tight (Latin) + Vazirmatn (Persian) from Google Fonts | Optimised for both scripts |

Nothing here is proprietary: every piece of content lives in five SQLite tables
and can be exported to WordPress (see `docs/wordpress-migration.md`).

---

## Running it

```bash
docker compose -f docker-compose.base44.yml up -d
```

- Public site: <http://localhost:3000> → redirects to `/fa`
- English: <http://localhost:3000/en>
- Studio: <http://localhost:3000/fa/admin>

The container installs dependencies on start and runs `next dev`, so source
edits are served live. The SQLite database and uploaded images live in the
`app_data` volume at `/app/data`, so they survive restarts.

### Environment

| Variable | Purpose | Default |
| --- | --- | --- |
| `ADMIN_PASSWORD` | Studio password | `changeme-ehsan` in `.env.base44-defaults` |
| `AUTH_SECRET` | Session cookie signing | generated development secret |
| `DB_PATH` | SQLite file | `/app/data/app.db` |
| `UPLOAD_DIR` | Uploaded images | `/app/data/uploads` |
| `NEXT_PUBLIC_SITE_URL` | Absolute URLs in metadata (optional) | — |

`.env.base44-defaults` is committed with placeholders. The platform's secret
file `/run/base44/app.env` is listed **last** in the compose `env_file` list, so
dashboard secrets always win.

---

## Routes

| Route | What it is |
| --- | --- |
| `/{fa,en}` | Homepage — hero, about, journey, projects, skills, process, resume, services, testimonials, contact |
| `/{fa,en}/projects` | All projects with category filter, search, sorting, featured toggle |
| `/{fa,en}/projects/[slug]` | Project detail template |
| `/{fa,en}/about` | About + technology journey |
| `/{fa,en}/resume` | Skills, process, education & experience, CV download |
| `/{fa,en}/contact` | Contact details + validated form |
| `/{fa,en}/admin` | Studio (protected) |
| `/{fa,en}/admin/login` | Studio sign-in |
| `/api/health` | Health probe used by the container |
| `/api/contact` | Contact form endpoint |
| `/api/cv?locale=fa` | Generated, downloadable HTML CV |
| `/api/uploads/[name]` | Uploaded image/PDF delivery |

`middleware.ts` sends `/` and any unprefixed path to `/fa`, so every URL is
language-scoped.

---

## Bilingual architecture

- Locale lives in the URL segment (`/fa/...`, `/en/...`) — SEO friendly and the
  same structure WPML/Polylang uses.
- UI copy: `lib/i18n.ts` (one dictionary, two complete trees).
- Content copy: every content table stores `*_fa` and `*_en` columns.
- Direction: `<html lang dir>` is set from the locale; layout uses CSS **logical
  properties** (`padding-inline`, `inset-inline-start`) so one stylesheet serves
  both directions.
- Numbers: `formatNumber()` renders Persian digits on the Persian site.
- The language switcher keeps the current page and swaps the URL segment.

## Theming

Two art-directed atmospheres, not an inversion:

| Token | Forest & Amber (dark) | Cream & Pine (light) |
| --- | --- | --- |
| Background | `#071A14` | `#F8F4ED` |
| Surface | `#0C261E` | `#FFFFFF` |
| Text | `#F6F1E7` | `#12241D` |
| Accent | `#FFB81C` | `#0A2920` |
| Secondary accent | `#FFB81C` | `#FFB81C` (discs, dots) |

`data-theme` on `<html>` drives every token; the choice is stored in
`localStorage` and applied by an inline script before first paint (no flash).

---

## Studio (portfolio management)

Sign in at `/{locale}/admin` with `ADMIN_PASSWORD`.

- **Projects** — create, edit, delete, reorder (accessible ↑/↓ controls), cover
  image upload, multi-image gallery, bilingual title/summary/body, category,
  technologies, year, status, featured flag, live/repo URLs, slug.
- **Content** — portrait, CV file, about lead (both languages), contact details,
  social URLs; education & experience entries; testimonials (hidden when empty).
- **Messages** — contact form submissions with reply/delete.

Security: a signed, `httpOnly` session cookie; every admin API route re-checks
the session. Uploads are limited to images/PDF, 8 MB, random filenames, served
with `nosniff`. Administrative UI is never rendered for anonymous visitors.

Data model:

```
projects(id, slug, title_fa, title_en, category, summary_*, body_*, tech, year,
         status, featured, demo, cover_url, gallery JSON, live_url, repo_url,
         sort_order, created_at)
testimonials(id, name, role_*, quote_*, visible, sort_order)
experiences(id, kind education|experience, title_*, org_*, start_label,
            end_label, desc_*, sort_order)
messages(id, name, email, subject, message, is_read, created_at)
settings(key, value)  -- portrait_url, cv_url, about_lead_*, contact_*, social URLs
```

The six seeded projects are **demonstration content** (`demo = 1`) and are
labelled as such on the public site. Saving one from the studio clears the flag.

---

## Content honesty

No employment history, clients, awards, certifications or proficiency
percentages are invented. Skill levels are descriptive labels
(learning / practising / confident / exploring), testimonials render only when
real ones are added, and the experience column shows an explicit empty state.

The portrait is intentionally a placeholder frame — upload a real photo from
the studio (`Content → Portrait`). No synthetic portrait is generated.

---

## WordPress migration

The whole point of the structure above is a clean move to WordPress + Elementor
Pro. Full field-by-field mapping, template plan and bilingual strategy:
**[`docs/wordpress-migration.md`](docs/wordpress-migration.md)**.

Short version:

- `project` → CPT `project`, `category` → taxonomy `project_category`,
  `tech` → taxonomy `project_tech`, `featured/year/status/urls` → ACF fields.
- `experiences` → CPT `timeline_event` (or a repeater), `testimonials` → CPT.
- `settings` → ACF Options Page.
- CSS tokens → Elementor Global Colors / Global Fonts.
- `*_fa` / `*_en` columns → WPML or Polylang with `/fa/` and `/en/` directories.

---

## SEO & accessibility

Semantic landmarks, one `h1` per page, per-page metadata, canonical +
`hreflang` alternates, Open Graph/Twitter cards, JSON-LD `Person`, image alt
text, lazy loading, `prefers-reduced-motion` support, 44px minimum touch
targets, visible focus rings and a skip link.

`/sitemap.xml` and `/robots.txt` are generated by `app/sitemap.ts` and
`app/robots.ts`.
