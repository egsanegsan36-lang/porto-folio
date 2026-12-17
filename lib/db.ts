import Database from 'better-sqlite3';
import fs from 'node:fs';
import path from 'node:path';
import { seed } from './seed';

const DB_PATH = process.env.DB_PATH || path.join(process.cwd(), 'data', 'app.db');

declare global {
  // eslint-disable-next-line no-var
  var __er_db: Database.Database | undefined;
}

const SCHEMA = `
CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title_fa TEXT NOT NULL DEFAULT '',
  title_en TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'web-design',
  summary_fa TEXT NOT NULL DEFAULT '',
  summary_en TEXT NOT NULL DEFAULT '',
  body_fa TEXT NOT NULL DEFAULT '',
  body_en TEXT NOT NULL DEFAULT '',
  tech TEXT NOT NULL DEFAULT '',
  year TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'completed',
  featured INTEGER NOT NULL DEFAULT 0,
  demo INTEGER NOT NULL DEFAULT 0,
  cover_url TEXT NOT NULL DEFAULT '',
  gallery TEXT NOT NULL DEFAULT '[]',
  live_url TEXT NOT NULL DEFAULT '',
  repo_url TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS testimonials (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL DEFAULT '',
  role_fa TEXT NOT NULL DEFAULT '',
  role_en TEXT NOT NULL DEFAULT '',
  quote_fa TEXT NOT NULL DEFAULT '',
  quote_en TEXT NOT NULL DEFAULT '',
  visible INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS experiences (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL DEFAULT 'education',
  title_fa TEXT NOT NULL DEFAULT '',
  title_en TEXT NOT NULL DEFAULT '',
  org_fa TEXT NOT NULL DEFAULT '',
  org_en TEXT NOT NULL DEFAULT '',
  start_label TEXT NOT NULL DEFAULT '',
  end_label TEXT NOT NULL DEFAULT '',
  desc_fa TEXT NOT NULL DEFAULT '',
  desc_en TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL DEFAULT '',
  message TEXT NOT NULL,
  is_read INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL DEFAULT ''
);
`;

function migrate(db: Database.Database) {
  db.exec(SCHEMA);
}

export function getDb(): Database.Database {
  if (globalThis.__er_db) return globalThis.__er_db;

  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  const db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');
  migrate(db);
  seed(db);

  globalThis.__er_db = db;
  return db;
}

export function uploadDir(): string {
  const dir = process.env.UPLOAD_DIR || path.join(process.cwd(), 'data', 'uploads');
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}
