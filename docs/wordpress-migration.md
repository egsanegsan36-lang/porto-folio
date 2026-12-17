# WordPress / Elementor Pro migration guide

This project is deliberately shaped like a WordPress theme so the move is a
port, not a rewrite. Everything below maps 1:1 to native WordPress concepts.

---

## 1. What moves where

### Custom post types

| This app | WordPress |
| --- | --- |
| `projects` table | CPT `project` (`register_post_type`) |
| `testimonials` table | CPT `testimonial` (private, no single view) |
| `experiences` table | CPT `timeline_event` **or** an ACF repeater on an Options page |
| `settings` table | ACF Options Page "Site settings" |
| `messages` table | Fluent Forms / WPForms entries (or CPT `message`) |

### Taxonomies

| Field | WordPress |
| --- | --- |
| `projects.category` | taxonomy `project_category` (non-hierarchical) |
| `projects.tech` (comma list) | taxonomy `project_tech` |

Category keys used by the app: `web-design`, `frontend`, `wordpress`, `ui-ux`,
`ai`, `python`, `experiments`. Register them as terms with matching slugs.

### ACF field map — `project`

| App column | ACF field name | Type |
| --- | --- | --- |
| `title_fa` / `title_en` | `title_fa`, `title_en` | Text (or WPML translations of `post_title`) |
| `summary_fa` / `summary_en` | `summary_fa`, `summary_en` | Textarea |
| `body_fa` / `body_en` | post content (per language) | WYSIWYG |
| `cover_url` | `cover_image` | Image (return array) |
| `gallery` (JSON array) | `gallery` | Gallery |
| `year` | `project_year` | Text (4 chars) |
| `status` | `project_status` | Select: `concept`, `in-progress`, `completed` |
| `featured` | `is_featured` | True/False |
| `live_url` | `live_url` | URL |
| `repo_url` | `repo_url` | URL |
| `sort_order` | `menu_order` | native |
| `slug` | `post_name` | native |

### ACF field map — `timeline_event`

`kind` (select: education / experience), `title_fa`/`title_en`,
`org_fa`/`org_en`, `start_label`, `end_label`, `desc_fa`/`desc_en`.

### ACF field map — Options page

`portrait_image` (image), `cv_file` (file), `about_lead_fa`, `about_lead_en`,
`contact_email`, `contact_phone`, `instagram_url`, `github_url`,
`linkedin_url`, `telegram_url`.

### ACF field map — `testimonial`

`person_name` (title), `role_fa`, `role_en`, `quote_fa`, `quote_en`,
`is_visible` (true/false).

---

## 2. Theme structure

Create a classic (or block) theme whose templates mirror the components:

```
theme/
├─ header.php                ← components/Header.tsx
├─ footer.php                ← components/Footer.tsx
├─ front-page.php            ← app/[locale]/(site)/page.tsx
├─ page-about.php            ← About + Journey
├─ page-resume.php           ← Skills + Process + Resume
├─ page-contact.php          ← ContactSection
├─ archive-project.php       ← app/[locale]/(site)/projects/page.tsx
├─ single-project.php        ← app/[locale]/(site)/projects/[slug]/page.tsx
├─ parts/
│  ├─ hero.php               ← components/Hero.tsx
│  ├─ project-card.php       ← components/ProjectCard.tsx
│  ├─ skill-group.php        ← components/Skills.tsx
│  ├─ process.php            ← components/Process.tsx
│  ├─ timeline.php           ← components/Journey.tsx / ResumeSection.tsx
│  ├─ services.php           ← components/Services.tsx
│  ├─ testimonials.php       ← components/Testimonials.tsx
│  └─ contact-form.php       ← components/ContactForm.tsx
└─ assets/css/base.css       ← app/styles/base.css (unchanged)
```

Reuse the CSS files verbatim: class names are already BEM-ish and
framework-free, and all spacing uses logical properties so RTL works without a
second stylesheet.

### Enqueue

```php
wp_enqueue_style('er-base', get_theme_file_uri('/assets/css/base.css'), [], '1.0');
wp_enqueue_style('er-sections', get_theme_file_uri('/assets/css/sections.css'), ['er-base'], '1.0');
wp_enqueue_style('er-fonts',
  'https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300..900&family=Vazirmatn:wght@300..900&display=swap',
  [], null);
```

---

## 3. Elementor Pro setup

### Global settings (one change updates both themes)

**Site Settings → Global Colors**

| Elementor slot | Value |
| --- | --- |
| Primary | `#0A2920` (pine) |
| Secondary | `#FFB81C` (amber) |
| Text | `#12241D` |
| Accent | `#0A2920` |
| Custom: Surface | `#FFFFFF` |
| Custom: Muted | `#5C6B63` |

**Site Settings → Global Fonts**

- Primary: Inter Tight 700 (headings)
- Secondary: Inter Tight 400 (body)
- Text: Vazirmatn 400 (Persian body)
- Accent: Vazirmatn 700 (Persian headings)

Map the same names in the app's tokens (`--accent`, `--surface`, `--muted`,
`--font-display`) so both stay in sync.

### Templates

1. **Header** (Theme Builder → Header): logo left, nav centre (WP Menu), right
   group = language switcher shortcode + theme toggle + Contact button.
   Use the existing `.site-header` classes on the container for the sticky,
   blurred bar.
2. **Footer** (Theme Builder → Footer): deep-green section (`#0A2920`), wordmark,
   tagline in amber, two link columns, email, copyright with `[current_year]`.
3. **Single Project**: dynamic ACF fields; cover as background image with
   `object-fit: cover`; meta list = ACF text fields; gallery = Elementor Gallery
   widget; "next project" = Post Navigation widget.
4. **Archive Project**: Loop Grid with a taxonomy filter widget, 3 columns
   desktop / 2 tablet / 1 mobile.
5. **Popups**: mobile menu can stay CSS-only (`components/Header.tsx` logic is
   plain class toggling) — no JS framework required.

### Forms

Replace `components/ContactForm.tsx` with Elementor Pro Form:

- Fields: Name, Email, Subject, Message (all required; Message min 10 chars).
- Actions after submit: Email + Collect submissions (or webhook to your CRM).
- Spam: honeypot + reCAPTCHA v3.
- Keep `.form-card`, `.field`, `.field__error` classes for identical styling.

---

## 4. Bilingual strategy (WPML or Polylang)

The app stores `*_fa` and `*_en` columns; WordPress multilingual plugins instead
duplicate posts per language. Two valid routes:

**A. WPML / Polylang (recommended)**
- Languages: Persian (`fa_IR`, RTL, default) and English (`en_US`).
- URL format: **directories** → `/fa/...` and `/en/...` (same as this app).
- Do **not** create ACF fields per language; translate the post instead.
  Keep the `_fa`/`_en` field names only if you migrate as a single bilingual
  post (route B).

**B. Single post, bilingual fields**
- Keep ACF fields exactly as in the tables above.
- In templates: `$lang = function_exists('pll_current_language') ? pll_current_language() : 'fa';`
  then `get_field("summary_$lang")`.
- Simpler migration, but weaker editorial workflow and worse SEO per language.

Whichever route: set `<html lang="…" dir="…">` from the active language, and
keep all CSS logical properties so RTL needs no extra rules.

---

## 5. Data migration

1. Export the SQLite tables:
   ```bash
   sqlite3 /app/data/app.db ".mode json" "SELECT * FROM projects;" > projects.json
   ```
2. Write a one-off WP-CLI script (`wp eval-file import.php`) that:
   - creates a `project` post per row (`post_name` = `slug`, `menu_order` =
     `sort_order`, `post_status` = `publish`);
   - writes ACF fields with `update_field()`;
   - attaches `cover_url` / gallery images (download or re-upload the files);
   - sets terms for `project_category` and `project_tech`;
   - repeats for `testimonials`, `experiences` and the settings options page.
3. Uploaded files live in `/app/data/uploads` — copy them into
   `wp-content/uploads/` and rewrite URLs.
4. Redirect map: `/{fa,en}/projects/{slug}` → `/fa/projects/{slug}` (identical
   paths, so usually nothing to redirect).

---

## 6. What not to port

- `lib/db.ts`, `lib/data.ts`, API routes, middleware → replaced by WP queries,
  ACF, and the multilingual plugin.
- The studio UI → replaced by `wp-admin`.
- `app/sitemap.ts` / `app/robots.ts` → Yoast / Rank Math.

Everything else — CSS, class names, component structure, copy, imagery — moves
across unchanged.
