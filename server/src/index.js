/**
 * HTTP API for the Ehsan Rahro portfolio.
 *
 * Public surface : /api/content, /api/projects, /api/projects/:slug, /api/contact
 * Admin surface  : /api/admin/*  (guarded by the session cookie from auth.js)
 *
 * The API is deliberately boring and portable: plain REST, JSON documents and
 * SQLite. Nothing here is Base44-specific, so the content can be exported and
 * recreated in WordPress without rewriting the data model.
 */
import express from 'express';
import multer from 'multer';
import crypto from 'node:crypto';
import path from 'node:path';

import {
  UPLOAD_DIR,
  seedContent,
  listItems,
  getItem,
  findBySlug,
  insertItem,
  updateItem,
  removeItem,
  reorderItems,
  getSetting,
  setSetting,
  listMessages,
  insertMessage,
  removeMessage,
  db
} from './db.js';

import {
  collections,
  settingsSchemas,
  categories,
  statuses,
  skillGroups,
  skillLevels,
  serviceIcons
} from './schema.js';

import {
  COOKIE_NAME,
  requireAdmin,
  isAuthenticated,
  hasCredential,
  checkPassword,
  createPassword,
  setSession,
  clearSession
} from './auth.js';

seedContent();

const app = express();
const PORT = Number(process.env.PORT || 4000);

app.set('trust proxy', true);
app.disable('x-powered-by');
app.use(express.json({ limit: '4mb' }));
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

/* ------------------------------------------------------------- helpers --- */

const hits = new Map();
function throttled(key, max, windowMs) {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.reset < now) {
    hits.set(key, { count: 1, reset: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > max;
}

const clean = (value, max = 2000) => String(value ?? '').trim().slice(0, max);

const asI18n = (value) => {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return { fa: clean(value.fa, 8000), en: clean(value.en, 8000) };
  }
  const text = clean(value, 8000);
  return { fa: text, en: text };
};

const asLines = (value) => {
  const split = (input) => {
    if (Array.isArray(input)) return input.map((v) => clean(v, 8000)).filter(Boolean);
    return String(input ?? '')
      .split(/\n\s*\n/)
      .map((v) => clean(v, 8000))
      .filter(Boolean);
  };
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return { fa: split(value.fa), en: split(value.en) };
  }
  const lines = split(value);
  return { fa: lines, en: lines };
};

const asList = (value) => {
  if (Array.isArray(value)) return value.map((v) => clean(v, 60)).filter(Boolean).slice(0, 20);
  return String(value ?? '')
    .split(',')
    .map((v) => clean(v, 60))
    .filter(Boolean)
    .slice(0, 20);
};

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 64);
}

function sanitizeFields(fields, body, previous = {}) {
  const output = {};
  for (const field of fields) {
    const raw = body[field.key];
    if (raw === undefined && previous[field.key] !== undefined) {
      output[field.key] = previous[field.key];
      continue;
    }
    switch (field.type) {
      case 'i18n':
      case 'i18n-textarea':
        output[field.key] = asI18n(raw ?? previous[field.key]);
        break;
      case 'i18n-lines':
        output[field.key] = asLines(raw ?? previous[field.key]);
        break;
      case 'select':
        output[field.key] = field.options?.some((o) => o.id === raw) ? raw : field.options?.[0]?.id ?? '';
        break;
      case 'boolean':
        output[field.key] = Boolean(raw);
        break;
      case 'list':
        output[field.key] = asList(raw);
        break;
      case 'images':
        output[field.key] = Array.isArray(raw) ? raw.map((v) => clean(v, 500)).filter(Boolean).slice(0, 12) : [];
        break;
      case 'pairs':
        output[field.key] = Array.isArray(raw)
          ? raw
              .map((row) => ({
                id: clean(row?.id, 40) || slugify(row?.label) || 'link',
                label: clean(row?.label, 60),
                url: clean(row?.url, 400)
              }))
              .filter((row) => row.label && row.url)
              .slice(0, 12)
          : [];
        break;
      case 'image':
      case 'url':
      case 'slug':
      case 'text':
      default:
        output[field.key] = clean(raw ?? previous[field.key], 500);
    }
  }
  return output;
}

function withSlug(collection, data, currentId) {
  if (collection !== 'projects') return data;
  const base =
    slugify(data.slug) ||
    slugify(data.title?.en) ||
    slugify(data.title?.fa) ||
    `project-${Date.now().toString(36)}`;
  const taken = listItems('projects').some((item) => item.slug === base && item.id !== currentId);
  return { ...data, slug: taken ? `${base}-${Date.now().toString(36).slice(-4)}` : base };
}

function publicContent() {
  return {
    profile: getSetting('profile', {}),
    categories,
    statuses,
    skillGroups,
    skillLevels,
    projects: listItems('projects'),
    skills: listItems('skills'),
    journey: listItems('journey'),
    process: listItems('process'),
    services: listItems('services'),
    education: listItems('education'),
    experience: listItems('experience'),
    testimonials: listItems('testimonials').filter((item) => item.published !== false)
  };
}

/* -------------------------------------------------------------- public --- */

app.get('/api/health', (req, res) => {
  db.prepare('SELECT 1').get();
  res.json({ ok: true, service: 'portfolio-api' });
});

app.get('/api/content', (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json(publicContent());
});

app.get('/api/projects', (req, res) => {
  res.json(listItems('projects'));
});

app.get('/api/projects/:slug', (req, res) => {
  const project = findBySlug('projects', req.params.slug);
  if (!project) return res.status(404).json({ error: 'not_found' });
  res.json(project);
});

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

app.post('/api/contact', (req, res) => {
  if (throttled(`contact:${req.ip}`, 5, 60_000)) {
    return res.status(429).json({ error: 'too_many_requests' });
  }
  const body = req.body || {};
  const name = clean(body.name, 120);
  const email = clean(body.email, 180);
  const subject = clean(body.subject, 180);
  const message = clean(body.message, 4000);
  const locale = body.locale === 'en' ? 'en' : 'fa';

  const fields = {};
  if (name.length < 2) fields.name = true;
  if (!EMAIL_RE.test(email)) fields.email = true;
  if (subject.length < 2) fields.subject = true;
  if (message.length < 5) fields.message = true;
  if (Object.keys(fields).length) return res.status(422).json({ error: 'invalid', fields });

  insertMessage({ name, email, subject, body: message, locale });
  res.status(201).json({ ok: true });
});

/* ---------------------------------------------------------------- auth --- */

app.get('/api/auth/status', (req, res) => {
  res.json({ needsSetup: !hasCredential(), authenticated: isAuthenticated(req) });
});

app.post('/api/auth/setup', (req, res) => {
  if (hasCredential()) return res.status(409).json({ error: 'already_configured' });
  const password = String(req.body?.password || '');
  if (password.length < 8) return res.status(422).json({ error: 'weak_password' });
  createPassword(password);
  setSession(res);
  res.status(201).json({ ok: true });
});

app.post('/api/auth/login', (req, res) => {
  if (throttled(`login:${req.ip}`, 8, 60_000)) {
    return res.status(429).json({ error: 'too_many_requests' });
  }
  if (!hasCredential()) return res.status(409).json({ error: 'needs_setup' });
  if (!checkPassword(String(req.body?.password || ''))) {
    return res.status(401).json({ error: 'invalid_credentials' });
  }
  setSession(res);
  res.json({ ok: true });
});

app.post('/api/auth/logout', (req, res) => {
  clearSession(res);
  res.json({ ok: true });
});

app.post('/api/admin/password', requireAdmin, (req, res) => {
  const current = String(req.body?.current || '');
  const next = String(req.body?.password || '');
  if (!checkPassword(current)) return res.status(401).json({ error: 'invalid_credentials' });
  if (next.length < 8) return res.status(422).json({ error: 'weak_password' });
  createPassword(next);
  setSession(res);
  res.json({ ok: true });
});

/* --------------------------------------------------------------- admin --- */

app.get('/api/admin/schema', requireAdmin, (req, res) => {
  res.json({ collections, settings: settingsSchemas, categories, statuses, skillGroups, skillLevels, serviceIcons });
});

app.get('/api/admin/overview', requireAdmin, (req, res) => {
  res.json({
    ...publicContent(),
    testimonials: listItems('testimonials'),
    messages: listMessages(),
    counts: {
      projects: listItems('projects').length,
      messages: listMessages().filter((m) => !m.is_read).length,
      testimonials: listItems('testimonials').length
    }
  });
});

app.post('/api/admin/items/:collection', requireAdmin, (req, res) => {
  const schema = collections[req.params.collection];
  if (!schema) return res.status(404).json({ error: 'unknown_collection' });
  const data = withSlug(req.params.collection, sanitizeFields(schema.fields, req.body || {}));
  res.status(201).json(insertItem(req.params.collection, data));
});

app.put('/api/admin/items/:collection/:id', requireAdmin, (req, res) => {
  const { collection, id } = req.params;
  const schema = collections[collection];
  if (!schema) return res.status(404).json({ error: 'unknown_collection' });
  const existing = getItem(collection, id);
  if (!existing) return res.status(404).json({ error: 'not_found' });
  const data = withSlug(collection, sanitizeFields(schema.fields, req.body || {}, existing), id);
  res.json(updateItem(collection, id, data));
});

app.delete('/api/admin/items/:collection/:id', requireAdmin, (req, res) => {
  if (!collections[req.params.collection]) return res.status(404).json({ error: 'unknown_collection' });
  if (!removeItem(req.params.collection, req.params.id)) return res.status(404).json({ error: 'not_found' });
  res.json({ ok: true });
});

app.post('/api/admin/items/:collection/reorder', requireAdmin, (req, res) => {
  const { collection } = req.params;
  if (!collections[collection]) return res.status(404).json({ error: 'unknown_collection' });
  const ids = Array.isArray(req.body?.ids) ? req.body.ids.map((id) => clean(id, 60)) : [];
  res.json(reorderItems(collection, ids));
});

app.put('/api/admin/settings/:key', requireAdmin, (req, res) => {
  const schema = settingsSchemas[req.params.key];
  if (!schema) return res.status(404).json({ error: 'unknown_setting' });
  const previous = getSetting(req.params.key, {});
  res.json(setSetting(req.params.key, sanitizeFields(schema.fields, req.body || {}, previous)));
});

app.get('/api/admin/messages', requireAdmin, (req, res) => {
  res.json(listMessages());
});

app.delete('/api/admin/messages/:id', requireAdmin, (req, res) => {
  if (!removeMessage(req.params.id)) return res.status(404).json({ error: 'not_found' });
  res.json({ ok: true });
});

/* ------------------------------------------------------------- uploads --- */

const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => cb(null, UPLOAD_DIR),
    filename: (req, file, cb) => {
      const ext = (path.extname(file.originalname) || '.jpg').toLowerCase().replace(/[^.a-z0-9]/g, '') || '.jpg';
      cb(null, `${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`);
    }
  }),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!/^image\/(jpeg|png|webp|avif|gif)$/.test(file.mimetype)) return cb(new Error('unsupported_type'));
    cb(null, true);
  }
});

app.post('/api/admin/upload', requireAdmin, upload.single('file'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'no_file' });
  res.status(201).json({
    url: `/api/uploads/${req.file.filename}`,
    name: req.file.originalname,
    size: req.file.size
  });
});

app.use(
  '/api/uploads',
  express.static(UPLOAD_DIR, { maxAge: '7d', index: false, dotfiles: 'deny', fallthrough: true })
);

/* --------------------------------------------------------------- misc ---- */

app.get('/sitemap.xml', (req, res) => {
  const base = `${req.protocol}://${req.get('host')}`;
  const staticPaths = ['', '/about', '/projects', '/resume', '/contact'];
  const projectPaths = listItems('projects').map((project) => `/projects/${project.slug}`);
  const urls = [];

  for (const lang of ['fa', 'en']) {
    for (const path of [...staticPaths, ...projectPaths]) {
      urls.push(
        `<url><loc>${base}/${lang}${path}</loc><changefreq>monthly</changefreq><priority>${
          path === '' ? '1.0' : '0.7'
        }</priority></url>`
      );
    }
  }

  res
    .type('application/xml')
    .send(
      `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join(
        ''
      )}</urlset>`
    );
});

app.use('/api', (req, res) => res.status(404).json({ error: 'not_found' }));

app.use((error, req, res, next) => {
  if (error?.code === 'LIMIT_FILE_SIZE') return res.status(413).json({ error: 'file_too_large' });
  if (error?.message === 'unsupported_type') return res.status(415).json({ error: 'unsupported_type' });
  console.error('[api]', error);
  if (res.headersSent) return next(error);
  res.status(500).json({ error: 'server_error' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[api] portfolio API listening on :${PORT} (cookie ${COOKIE_NAME})`);
});
