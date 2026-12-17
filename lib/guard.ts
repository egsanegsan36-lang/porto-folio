import { NextResponse } from 'next/server';
import { isAuthed } from './auth';

/** Returns a 401 response when the studio session is missing or expired. */
export async function requireAdmin(): Promise<NextResponse | null> {
  if (await isAuthed()) return null;
  return NextResponse.json({ error: 'unauthorized' }, { status: 401 });
}
