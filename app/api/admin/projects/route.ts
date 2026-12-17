import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/guard';
import { createProject, listProjects } from '@/lib/data';

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  return NextResponse.json({ projects: listProjects() });
}

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'invalid body' }, { status: 400 });
  }

  const titleFa = String(body.title_fa || '').trim();
  const titleEn = String(body.title_en || '').trim();
  if (!titleFa && !titleEn) {
    return NextResponse.json({ error: 'a title in at least one language is required' }, { status: 422 });
  }

  const project = createProject(body as never);
  return NextResponse.json({ ok: true, project }, { status: 201 });
}
