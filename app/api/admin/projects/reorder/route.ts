import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/guard';
import { reorderProjects } from '@/lib/data';

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  let body: { ids?: unknown };
  try {
    body = (await request.json()) as { ids?: unknown };
  } catch {
    return NextResponse.json({ error: 'invalid body' }, { status: 400 });
  }

  const ids = Array.isArray(body.ids)
    ? body.ids.map((value) => Number(value)).filter((value) => Number.isFinite(value))
    : [];

  if (!ids.length) return NextResponse.json({ error: 'ids required' }, { status: 422 });

  reorderProjects(ids);
  return NextResponse.json({ ok: true });
}
