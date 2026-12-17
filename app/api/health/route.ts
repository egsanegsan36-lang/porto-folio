import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    getDb().prepare('SELECT 1').get();
    return NextResponse.json({ ok: true, service: 'ehsan-rahro-portfolio' });
  } catch (error) {
    return NextResponse.json({ ok: false, error: 'database unavailable' }, { status: 500 });
  }
}
