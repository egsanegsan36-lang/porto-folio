/**
 * SQLite persistence layer.
 *
 * Every editable thing lives in one of four tables:
 *   items     – all collections (projects, skills, journey, …) as JSON documents
 *   settings  – singleton documents (profile)
 *   messages  – contact form inbox
 *   admin     – the single administrator credential (scrypt hash)
 *
 * JSON documents keep the content portable: the same files can be exported and
 * imported into WordPress as post meta / ACF fields.
 */
import Database from 'better-sqlite3';
import { mkdirSync, readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const ROOT = process.cwd();
export const DATA_DIR = process.env.DATA_DIR || path.join(ROOT, 'data');
export const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
export const CONTENT_DIR = path.join(ROOT, 'content');

mkdirSync(UPLOAD_DIR, { recursive: true });

export const db = new Database(path.join(DATA_DIR, 'portfolio.db'));
db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id         TEXT PRIMARY KEY,
    collection TEXT NOT NULL,
    data       TEXT NOT NULL,
    sort       INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS items_collection ON items (collection, sort);

  CREATE TABLE IF NOT EXISTS settings (
    key        TEXT PRIMARY KEY,
    data       TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS messages (
    id         TEXT PRIMARY KEY,
    name       TEXT NOT NULL,
    email      TEXT NOT NULL,
    subject    TEXT NOT NULL,
    body       TEXT NOT NULL,
    locale     TEXT NOT NULL DEFAULT 'fa',
    is_read    INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS admin (
    id         INTEGER PRIMARY KEY CHECK (id = 1),
    salt       TEXT NOT NULL,
    hash       TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`);

const now = () => new Date().toISOString();
const SEED_COLLECTIONS = [
  'projects',
  'skills',
  'journey',
  'process',
  'services',
  'education',
  'experience',
  'testimonials'
];

/** Fill the database from content/*.json the first time it is empty. */
export function seedContent() {
  const hasProfile = db.prepare('SELECT 1 FROM settings WHERE key = ?').get('profile');
  if (!hasProfile) {
    const file = path.join(CONTENT_DIR, 'profile.json');
    if (existsSync(file)) {
      const profile = JSON.parse(readFileSync(file, 'utf8'));
      db.prepare('INSERT INTO settings (key, data, updated_at) VALUES (?, ?, ?)').run(
        'profile',
        JSON.stringify(profile),
        now()
      );
    }
  }

  const count = db.prepare('SELECT COUNT(*) AS c FROM items WHERE collection = ?');
  const insert = db.prepare(
    'INSERT INTO items (id, collection, data, sort, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)'
  );

  for (const collection of SEED_COLLECTIONS) {
    if (count.get(collection).c > 0) continue;
    const file = path.join(CONTENT_DIR, `${collection}.json`);
    if (!existsSync(file)) continue;
    const rows = JSON.parse(readFileSync(file, 'utf8'));
    rows.forEach((row, index) => {
      insert.run(row.id || crypto.randomUUID(), collection, JSON.stringify(row), index, now(), now());
    });
  }
}

/* ---------------------------------------------------------------- items --- */

export function listItems(collection) {
  return db
    .prepare('SELECT id, data, sort FROM items WHERE collection = ? ORDER BY sort ASC, created_at ASC')
    .all(collection)
    .map((row) => ({ ...JSON.parse(row.data), id: row.id, sort: row.sort }));
}

export function getItem(collection, id) {
  const row = db.prepare('SELECT id, data, sort FROM items WHERE collection = ? AND id = ?').get(collection, id);
  return row ? { ...JSON.parse(row.data), id: row.id, sort: row.sort } : null;
}

export function findBySlug(collection, slug) {
  return listItems(collection).find((item) => item.slug === slug) || null;
}

export function insertItem(collection, data) {
  const id = data.id || crypto.randomUUID();
  const max = db.prepare('SELECT COALESCE(MAX(sort), -1) AS m FROM items WHERE collection = ?').get(collection).m;
  const payload = { ...data, id };
  db.prepare(
    'INSERT INTO items (id, collection, data, sort, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)'
  ).run(id, collection, JSON.stringify(payload), max + 1, now(), now());
  return getItem(collection, id);
}

export function updateItem(collection, id, data) {
  const existing = getItem(collection, id);
  if (!existing) return null;
  const payload = { ...data, id };
  db.prepare('UPDATE items SET data = ?, updated_at = ? WHERE collection = ? AND id = ?').run(
    JSON.stringify(payload),
    now(),
    collection,
    id
  );
  return getItem(collection, id);
}

export function removeItem(collection, id) {
  return db.prepare('DELETE FROM items WHERE collection = ? AND id = ?').run(collection, id).changes > 0;
}

export function reorderItems(collection, ids) {
  const update = db.prepare('UPDATE items SET sort = ?, updated_at = ? WHERE collection = ? AND id = ?');
  db.transaction(() => {
    ids.forEach((id, index) => update.run(index, now(), collection, id));
  })();
  return listItems(collection);
}

/* ------------------------------------------------------------- settings --- */

export function getSetting(key, fallback = null) {
  const row = db.prepare('SELECT data FROM settings WHERE key = ?').get(key);
  return row ? JSON.parse(row.data) : fallback;
}

export function setSetting(key, data) {
  db.prepare(
    'INSERT INTO settings (key, data, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at'
  ).run(key, JSON.stringify(data), now());
  return getSetting(key);
}

/* ------------------------------------------------------------- messages --- */

export function listMessages() {
  return db
    .prepare('SELECT id, name, email, subject, body, locale, is_read, created_at FROM messages ORDER BY created_at DESC')
    .all()
    .map((row) => ({ ...row, is_read: Boolean(row.is_read) }));
}

export function insertMessage(message) {
  const id = crypto.randomUUID();
  db.prepare(
    'INSERT INTO messages (id, name, email, subject, body, locale, is_read, created_at) VALUES (?, ?, ?, ?, ?, ?, 0, ?)'
  ).run(id, message.name, message.email, message.subject, message.body, message.locale || 'fa', now());
  return id;
}

export function removeMessage(id) {
  return db.prepare('DELETE FROM messages WHERE id = ?').run(id).changes > 0;
}

/* ---------------------------------------------------------------- admin --- */

export function getAdmin() {
  return db.prepare('SELECT salt, hash, updated_at FROM admin WHERE id = 1').get() || null;
}

export function saveAdmin(salt, hash) {
  db.prepare(
    'INSERT INTO admin (id, salt, hash, updated_at) VALUES (1, ?, ?, ?) ON CONFLICT(id) DO UPDATE SET salt = excluded.salt, hash = excluded.hash, updated_at = excluded.updated_at'
  ).run(salt, hash, now());
}
