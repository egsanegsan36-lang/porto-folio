# WordPress migration guide

This project is deliberately shaped so it can be rebuilt in WordPress without
losing content or rethinking the data model. Nothing here depends on a proprietary
backend: the content is JSON, the images are plain files, and the design is a small
set of CSS tokens.

There are two realistic paths.

---

## Path A — Elementor Pro + ACF (no custom theme)

Best if the site should stay editable by a non-developer. Everything is configured
through the WordPress admin.

### 1. Export the content

```bash
# one JSON payload with every collection, both languages
curl -s http://localhost:3000/api/content > content-export.json

# original seed files (same shape) are in server/content/
# uploaded images live in the api_data volume: /data/uploads
```

### 2. Register the content types

Put this in a small plugin (or `functions.php`). It creates the post types and
taxonomies that the JSON maps onto:

```php
add_action('init', function () {
    register_post_type('project', [
        'label'         => 'Projects',
        'public'        => true,
        'has_archive'   => true,
        'rewrite'       => ['slug' => 'projects'],
        'supports'      => ['title', 'editor', 'thumbnail', 'excerpt', 'page-attributes'],
        'show_in_rest'  => true,
    ]);

    register_taxonomy('project_category', 'project', [
        'label'        => 'Categories',
        'hierarchical' => true,
        'rewrite'      => ['slug' => 'project-category'],
        'show_in_rest' => true,
    ]);

    register_taxonomy('project_tech', 'project', [
        'label'        => 'Technologies',
        'hierarchical' => false,
        'show_in_rest' => true,
    ]);

    register_taxonomy('project_status', 'project', [
        'label'        => 'Status',
        'hierarchical' => false,
        'show_in_rest' => true,
    ]);

    // Optional extra collections from the same JSON shape.
    foreach ([
        'journey'   => 'Journey',
        'service'   => 'Services',
        'education' => 'Education',
        'experience'=> 'Experience',
        'testimonial' => 'Testimonials',
    ] as $slug => $label) {
        register_post_type($slug, [
            'label'       => $label,
            'public'      => false,
            'show_ui'     => true,
            'supports'    => ['title', 'editor', 'thumbnail', 'page-attributes'],
            'show_in_rest'=> true,
        ]);
    }
});
```

### 3. Field mapping

| JSON field | WordPress location | Notes |
| --- | --- | --- |
| `title` | Post title (one post per language) | Polylang/WPML translations link them |
| `summary` | Excerpt | |
| `description[]` | Post content (paragraph blocks) | Keep the paragraph split |
| `category` | `project_category` term | |
| `tech[]` | `project_tech` terms | |
| `status` | `project_status` term | `concept` / `in-progress` / `live` |
| `year` | ACF text `year` | |
| `featured` | ACF true/false `featured` | Drives the home page query |
| `demo` | ACF true/false `demo` | Keeps the "demonstration content" badge honest |
| `liveUrl`, `repoUrl` | ACF url fields | |
| `cover` | Featured image | |
| `gallery[]` | ACF gallery | |
| `sort` | `menu_order` | Enables drag-and-drop ordering in the admin |

Profile fields (`profile.json`) belong on an **ACF options page** ("Site settings"):
name, role, headline, brand statement, supporting text, about paragraphs, status,
since, email, phone, portrait, socials (repeater with label + url).

### 4. Build the templates in Elementor Pro

| This site | Elementor |
| --- | --- |
| Home | Page template assembled from sections; projects via **Loop Grid** filtered on `featured = 1` |
| Projects archive | **Archive** template + Loop Grid, with taxonomy filter widget |
| Project detail | **Single** template for `project`; dynamic tags for ACF fields |
| Resume | Page with two Loop Grids (`education`, `experience`) |
| Header / footer | Theme Builder header & footer, sticky header, mobile menu |
| Admin dashboard | Replaced entirely by WP admin (posts, taxonomies, ACF) |

### 5. Bilingual

- **Polylang** (free) or **WPML**: create `fa` (default, RTL) and `en`.
- Set the Persian locale to `fa_IR` so WordPress loads RTL styles; set the site
  language per page.
- Map the same menu to both languages; Polylang duplicates the nav automatically.
- Fonts: upload `Vazirmatn` and `Syne`/`Inter` in Elementor's custom fonts, and set
  a body/heading family per language using Elementor's per-language settings or a
  tiny `body:lang(fa)` rule.

### 6. Design tokens

Copy the values from `web/src/styles/tokens.css` into **Elementor → Site Settings →
Global Colors / Global Fonts** (or `theme.json`):

```
Dark:  canvas #080808 · surface #111111 · ink #F5F5F5 · muted #999999 · accent #E50920 · line rgba(255,255,255,.09)
Light: canvas #F5F4F1 · surface #FFFFFF · ink #151515 · muted #686868 · accent #D71932 · line #E5E2DE
Display: Syne 700/800 (English) · Vazirmatn 700/800 (Persian)
Body: Inter 400/500 (English) · Vazirmatn 400/500 (Persian)
```

### 7. Forms and messages

Replace `POST /api/contact` with **Contact Form 7** (or WPForms) and store entries
with **Flamingo**, so nothing is lost. Keep the same field names and validation
messages from `web/src/lib/strings.js` (`contact.form.*`).

### 8. URLs, SEO, redirects

- Slugs already match: `/fa/projects/aurora-editorial-portfolio` →
  `/fa/projects/aurora-editorial-portfolio` if you use the same permalink structure
  (`/%postname%/` under the language prefix).
- Install **Rank Math** or **Yoast**; both cover the OG tags, canonical and
  `hreflang` alternates this site writes in `web/src/lib/seo.js`.
- The generated `/sitemap.xml` is replaced by the SEO plugin's sitemap.
- Add 301 redirects for anything that changes.

---

## Path B — a small custom theme

Best if the design should stay pixel-identical and the team is comfortable with PHP.

1. Copy the CSS from `web/src/styles/` into the theme, keeping the token file as
   `:root` / `[data-theme]` custom properties.
2. Recreate each section as a template part (`template-parts/section-about.php`,
   …) driven by ACF getters instead of React props.
3. Use `wp_nav_menu()` for the header/footer navigation and a small JS file for the
   theme toggle, mobile menu and reveal-on-scroll (the logic is ~120 lines in
   `web/src/lib/theme.jsx` and `web/src/lib/useReveal.js`).
4. For the language switch, Polylang's `pll_the_languages()` plus `body_class()`
   for RTL works well; the layout already relies on logical CSS properties.

---

## What not to port

- The Express API and the SQLite tables: they exist only because the static
  environment has no PHP. WordPress replaces both.
- The admin dashboard (`web/src/pages/Admin.jsx`): WordPress's own admin, ACF fields
  and taxonomy screens do the same job with more polish.
- The in-memory rate limiting: use a plugin (e.g. a security plugin) instead.

## Migration checklist

- [ ] Export `content-export.json` and the uploads folder
- [ ] Register `project` + taxonomies (and optional CPTs)
- [ ] Create ACF field groups exactly as in the mapping table
- [ ] Import projects one by one (or with WP All Import using the JSON)
- [ ] Create the two languages and link translations
- [ ] Rebuild header, footer, home, archive, single, resume, contact templates
- [ ] Copy global colours and fonts
- [ ] Replace the contact form and confirm entries are stored
- [ ] Verify `/fa` and `/en`, dark and light, desktop and mobile
- [ ] Redirect old URLs, submit the new sitemap
