import { getDb } from './db';
import { SETTINGS_DEFAULTS } from './defaults';

export type Project = {
  id: number;
  slug: string;
  title_fa: string;
  title_en: string;
  category: string;
  summary_fa: string;
  summary_en: string;
  body_fa: string;
  body_en: string;
  tech: string;
  year: string;
  status: string;
  featured: boolean;
  demo: boolean;
  cover_url: string;
  gallery: string[];
  live_url: string;
  repo_url: string;
  sort_order: number;
  created_at: string;
};

export type Testimonial = {
  id: number;
  name: string;
  role_fa: string;
  role_en: string;
  quote_fa: string;
  quote_en: string;
  visible: boolean;
  sort_order: number;
};

export type Experience = {
  id: number;
  kind: 'education' | 'experience';
  title_fa: string;
  title_en: string;
  org_fa: string;
  org_en: string;
  start_label: string;
  end_label: string;
  desc_fa: string;
  desc_en: string;
  sort_order: number;
};

export type Message = {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

export type SiteSettings = Record<string, string>;

function toProject(row: any): Project {
  let gallery: string[] = [];
  try {
    const parsed = JSON.parse(row.gallery || '[]');
    if (Array.isArray(parsed)) gallery = parsed.filter((item) => typeof item === 'string');
  } catch {
    gallery = [];
  }
  return {
    ...row,
    featured: Boolean(row.featured),
    demo: Boolean(row.demo),
    gallery,
  } as Project;
}

export function listProjects(): Project[] {
  const rows = getDb()
    .prepare('SELECT * FROM projects ORDER BY sort_order ASC, id ASC')
    .all() as any[];
  return rows.map(toProject);
}

export function getProjectBySlug(slug: string): Project | null {
  const row = getDb().prepare('SELECT * FROM projects WHERE slug = ?').get(slug) as any;
  return row ? toProject(row) : null;
}

export function getProjectById(id: number): Project | null {
  const row = getDb().prepare('SELECT * FROM projects WHERE id = ?').get(id) as any;
  return row ? toProject(row) : null;
}

export type ProjectInput = Partial<Omit<Project, 'id' | 'created_at'>>;

export function slugify(value: string, fallback: string): string {
  const base = (value || '')
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9\u0600-\u06FF-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return base || fallback;
}

function uniqueSlug(candidate: string, id?: number): string {
  const db = getDb();
  let slug = candidate;
  let attempt = 1;
  while (true) {
    const row = db.prepare('SELECT id FROM projects WHERE slug = ?').get(slug) as { id: number } | undefined;
    if (!row || row.id === id) return slug;
    attempt += 1;
    slug = `${candidate}-${attempt}`;
  }
}

export function createProject(input: ProjectInput): Project {
  const db = getDb();
  const max = db.prepare('SELECT COALESCE(MAX(sort_order), 0) AS n FROM projects').get() as { n: number };
  const baseSlug = slugify(input.slug || input.title_en || input.title_fa || '', `project-${Date.now()}`);
  const slug = uniqueSlug(baseSlug);

  const result = db
    .prepare(
      `INSERT INTO projects
        (slug, title_fa, title_en, category, summary_fa, summary_en, body_fa, body_en,
         tech, year, status, featured, demo, cover_url, gallery, live_url, repo_url, sort_order)
       VALUES
        (@slug, @title_fa, @title_en, @category, @summary_fa, @summary_en, @body_fa, @body_en,
         @tech, @year, @status, @featured, 0, @cover_url, @gallery, @live_url, @repo_url, @sort_order)`,
    )
    .run({
      slug,
      title_fa: input.title_fa ?? '',
      title_en: input.title_en ?? '',
      category: input.category ?? 'web-design',
      summary_fa: input.summary_fa ?? '',
      summary_en: input.summary_en ?? '',
      body_fa: input.body_fa ?? '',
      body_en: input.body_en ?? '',
      tech: input.tech ?? '',
      year: input.year ?? '',
      status: input.status ?? 'completed',
      featured: input.featured ? 1 : 0,
      cover_url: input.cover_url ?? '',
      gallery: JSON.stringify(input.gallery ?? []),
      live_url: input.live_url ?? '',
      repo_url: input.repo_url ?? '',
      sort_order: max.n + 1,
    });

  return getProjectById(Number(result.lastInsertRowid)) as Project;
}

export function updateProject(id: number, input: ProjectInput): Project | null {
  const existing = getProjectById(id);
  if (!existing) return null;

  const baseSlug = slugify(input.slug || existing.slug, existing.slug);
  const slug = uniqueSlug(baseSlug, id);

  getDb()
    .prepare(
      `UPDATE projects SET
        slug = @slug, title_fa = @title_fa, title_en = @title_en, category = @category,
        summary_fa = @summary_fa, summary_en = @summary_en, body_fa = @body_fa, body_en = @body_en,
        tech = @tech, year = @year, status = @status, featured = @featured,
        cover_url = @cover_url, gallery = @gallery, live_url = @live_url, repo_url = @repo_url,
        demo = 0
       WHERE id = @id`,
    )
    .run({
      id,
      slug,
      title_fa: input.title_fa ?? existing.title_fa,
      title_en: input.title_en ?? existing.title_en,
      category: input.category ?? existing.category,
      summary_fa: input.summary_fa ?? existing.summary_fa,
      summary_en: input.summary_en ?? existing.summary_en,
      body_fa: input.body_fa ?? existing.body_fa,
      body_en: input.body_en ?? existing.body_en,
      tech: input.tech ?? existing.tech,
      year: input.year ?? existing.year,
      status: input.status ?? existing.status,
      featured: (input.featured ?? existing.featured) ? 1 : 0,
      cover_url: input.cover_url ?? existing.cover_url,
      gallery: JSON.stringify(input.gallery ?? existing.gallery),
      live_url: input.live_url ?? existing.live_url,
      repo_url: input.repo_url ?? existing.repo_url,
    });

  return getProjectById(id);
}

export function deleteProject(id: number): void {
  getDb().prepare('DELETE FROM projects WHERE id = ?').run(id);
}

export function reorderProjects(ids: number[]): void {
  const db = getDb();
  const update = db.prepare('UPDATE projects SET sort_order = ? WHERE id = ?');
  const run = db.transaction((list: number[]) => {
    list.forEach((id, index) => update.run(index + 1, id));
  });
  run(ids);
}

export function listTestimonials(visibleOnly = false): Testimonial[] {
  const sql = visibleOnly
    ? 'SELECT * FROM testimonials WHERE visible = 1 ORDER BY sort_order ASC, id ASC'
    : 'SELECT * FROM testimonials ORDER BY sort_order ASC, id ASC';
  const rows = getDb().prepare(sql).all() as any[];
  return rows.map((row) => ({ ...row, visible: Boolean(row.visible) }));
}

export function saveTestimonial(input: Partial<Testimonial>, id?: number): void {
  const db = getDb();
  if (id) {
    const current = db.prepare('SELECT * FROM testimonials WHERE id = ?').get(id) as any;
    if (!current) return;
    db.prepare(
      `UPDATE testimonials SET name=@name, role_fa=@role_fa, role_en=@role_en,
        quote_fa=@quote_fa, quote_en=@quote_en, visible=@visible WHERE id=@id`,
    ).run({
      id,
      name: input.name ?? current.name,
      role_fa: input.role_fa ?? current.role_fa,
      role_en: input.role_en ?? current.role_en,
      quote_fa: input.quote_fa ?? current.quote_fa,
      quote_en: input.quote_en ?? current.quote_en,
      visible: (input.visible ?? Boolean(current.visible)) ? 1 : 0,
    });
    return;
  }
  const max = db.prepare('SELECT COALESCE(MAX(sort_order), 0) AS n FROM testimonials').get() as { n: number };
  db.prepare(
    `INSERT INTO testimonials (name, role_fa, role_en, quote_fa, quote_en, visible, sort_order)
     VALUES (@name, @role_fa, @role_en, @quote_fa, @quote_en, @visible, @sort_order)`,
  ).run({
    name: input.name ?? '',
    role_fa: input.role_fa ?? '',
    role_en: input.role_en ?? '',
    quote_fa: input.quote_fa ?? '',
    quote_en: input.quote_en ?? '',
    visible: input.visible === false ? 0 : 1,
    sort_order: max.n + 1,
  });
}

export function deleteTestimonial(id: number): void {
  getDb().prepare('DELETE FROM testimonials WHERE id = ?').run(id);
}

export function listExperiences(kind?: 'education' | 'experience'): Experience[] {
  const sql = kind
    ? 'SELECT * FROM experiences WHERE kind = ? ORDER BY sort_order ASC, id ASC'
    : 'SELECT * FROM experiences ORDER BY kind ASC, sort_order ASC, id ASC';
  return (kind ? getDb().prepare(sql).all(kind) : getDb().prepare(sql).all()) as Experience[];
}

export function saveExperience(input: Partial<Experience>, id?: number): void {
  const db = getDb();
  if (id) {
    const current = db.prepare('SELECT * FROM experiences WHERE id = ?').get(id) as any;
    if (!current) return;
    db.prepare(
      `UPDATE experiences SET kind=@kind, title_fa=@title_fa, title_en=@title_en, org_fa=@org_fa,
        org_en=@org_en, start_label=@start_label, end_label=@end_label,
        desc_fa=@desc_fa, desc_en=@desc_en WHERE id=@id`,
    ).run({
      id,
      kind: input.kind ?? current.kind,
      title_fa: input.title_fa ?? current.title_fa,
      title_en: input.title_en ?? current.title_en,
      org_fa: input.org_fa ?? current.org_fa,
      org_en: input.org_en ?? current.org_en,
      start_label: input.start_label ?? current.start_label,
      end_label: input.end_label ?? current.end_label,
      desc_fa: input.desc_fa ?? current.desc_fa,
      desc_en: input.desc_en ?? current.desc_en,
    });
    return;
  }
  const max = db.prepare('SELECT COALESCE(MAX(sort_order), 0) AS n FROM experiences').get() as { n: number };
  db.prepare(
    `INSERT INTO experiences
      (kind, title_fa, title_en, org_fa, org_en, start_label, end_label, desc_fa, desc_en, sort_order)
     VALUES (@kind, @title_fa, @title_en, @org_fa, @org_en, @start_label, @end_label, @desc_fa, @desc_en, @sort_order)`,
  ).run({
    kind: input.kind ?? 'experience',
    title_fa: input.title_fa ?? '',
    title_en: input.title_en ?? '',
    org_fa: input.org_fa ?? '',
    org_en: input.org_en ?? '',
    start_label: input.start_label ?? '',
    end_label: input.end_label ?? '',
    desc_fa: input.desc_fa ?? '',
    desc_en: input.desc_en ?? '',
    sort_order: max.n + 1,
  });
}

export function deleteExperience(id: number): void {
  getDb().prepare('DELETE FROM experiences WHERE id = ?').run(id);
}

export function createMessage(input: { name: string; email: string; subject: string; message: string }): void {
  getDb()
    .prepare('INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)')
    .run(input.name, input.email, input.subject, input.message);
}

export function listMessages(): Message[] {
  const rows = getDb().prepare('SELECT * FROM messages ORDER BY id DESC').all() as any[];
  return rows.map((row) => ({ ...row, is_read: Boolean(row.is_read) }));
}

export function deleteMessage(id: number): void {
  getDb().prepare('DELETE FROM messages WHERE id = ?').run(id);
}

export function getSettings(): SiteSettings {
  const rows = getDb().prepare('SELECT key, value FROM settings').all() as { key: string; value: string }[];
  const settings: SiteSettings = { ...SETTINGS_DEFAULTS };
  for (const row of rows) settings[row.key] = row.value;
  return settings;
}

export function saveSettings(patch: Record<string, string>): SiteSettings {
  const db = getDb();
  const upsert = db.prepare(
    'INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
  );
  const run = db.transaction((entries: [string, string][]) => {
    for (const [key, value] of entries) {
      if (key in SETTINGS_DEFAULTS) upsert.run(key, value);
    }
  });
  run(Object.entries(patch));
  return getSettings();
}
