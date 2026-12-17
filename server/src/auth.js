/**
 * Session handling for the portfolio admin.
 *
 * - The administrator credential is a scrypt hash stored in SQLite. If none
 *   exists yet, the admin screen offers a one-time setup form (no default
 *   password is ever shipped with the code).
 * - Sessions are stateless HMAC-signed tokens in an httpOnly, SameSite=Lax
 *   cookie, so the API can be rebuilt without logging everyone out.
 */
import crypto from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { DATA_DIR, getAdmin, saveAdmin } from './db.js';

export const COOKIE_NAME = 'er_admin';
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

function secret() {
  if (process.env.AUTH_SECRET) return process.env.AUTH_SECRET;
  const file = path.join(DATA_DIR, 'auth-secret');
  if (existsSync(file)) return readFileSync(file, 'utf8').trim();
  const value = crypto.randomBytes(32).toString('hex');
  writeFileSync(file, value, { mode: 0o600 });
  return value;
}

const b64 = (value) => Buffer.from(value).toString('base64url');

export function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  return { salt, hash: crypto.scryptSync(password, salt, 64).toString('hex') };
}

export function verifyPassword(password, salt, hash) {
  const candidate = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(hash, 'hex');
  return candidate.length === expected.length && crypto.timingSafeEqual(candidate, expected);
}

export function createPassword(password) {
  const { salt, hash } = hashPassword(password);
  saveAdmin(salt, hash);
}

export function checkPassword(password) {
  const admin = getAdmin();
  if (admin) return verifyPassword(password, admin.salt, admin.hash);
  const bootstrap = process.env.ADMIN_PASSWORD;
  if (!bootstrap) return false;
  const a = Buffer.from(String(password));
  const b = Buffer.from(bootstrap);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function hasCredential() {
  return Boolean(getAdmin() || process.env.ADMIN_PASSWORD);
}

/**
 * Sessions are bound to the current credential version, so changing the password
 * (or removing the credential) invalidates every previously issued cookie.
 */
function sessionEpoch() {
  const admin = getAdmin();
  if (admin) return admin.updated_at;
  return process.env.ADMIN_PASSWORD ? 'env' : 'none';
}

export function signToken() {
  const payload = b64(
    JSON.stringify({ sub: 'admin', exp: Date.now() + MAX_AGE_SECONDS * 1000, v: sessionEpoch() })
  );
  const mac = crypto.createHmac('sha256', secret()).update(payload).digest('base64url');
  return `${payload}.${mac}`;
}

export function verifyToken(token) {
  if (typeof token !== 'string' || !token.includes('.')) return false;
  const [payload, mac] = token.split('.');
  const expected = crypto.createHmac('sha256', secret()).update(payload).digest('base64url');
  const a = Buffer.from(mac);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return data.sub === 'admin' && data.exp > Date.now() && data.v === sessionEpoch();
  } catch {
    return false;
  }
}

export function readCookie(header, name) {
  if (!header) return null;
  for (const part of header.split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return decodeURIComponent(rest.join('='));
  }
  return null;
}

export function isAuthenticated(req) {
  return verifyToken(readCookie(req.headers.cookie, COOKIE_NAME));
}

export function setSession(res) {
  res.setHeader(
    'Set-Cookie',
    `${COOKIE_NAME}=${signToken()}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${MAX_AGE_SECONDS}`
  );
}

export function clearSession(res) {
  res.setHeader('Set-Cookie', `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
}

export function requireAdmin(req, res, next) {
  if (!isAuthenticated(req)) return res.status(401).json({ error: 'unauthorized' });
  next();
}
