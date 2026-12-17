import { NextResponse } from 'next/server';
import { createMessage } from '@/lib/data';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'invalid body' }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (String(body.website || '').trim()) {
    return NextResponse.json({ ok: true });
  }

  const name = String(body.name || '').trim().slice(0, 120);
  const email = String(body.email || '').trim().slice(0, 180);
  const subject = String(body.subject || '').trim().slice(0, 180);
  const message = String(body.message || '').trim().slice(0, 5000);

  if (!name || !email || !message || !EMAIL.test(email)) {
    return NextResponse.json({ error: 'invalid fields' }, { status: 422 });
  }

  createMessage({ name, email, subject: subject || '(no subject)', message });
  return NextResponse.json({ ok: true });
}
