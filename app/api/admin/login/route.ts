import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { checkPassword, createToken, SESSION_COOKIE, sessionCookieOptions } from '@/lib/auth';

export async function POST(request: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'invalid body' }, { status: 400 });
  }

  if (!checkPassword(String(body.password || ''))) {
    return NextResponse.json({ error: 'invalid credentials' }, { status: 401 });
  }

  const store = await cookies();
  store.set(SESSION_COOKIE, createToken(), sessionCookieOptions);
  return NextResponse.json({ ok: true });
}
