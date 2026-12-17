import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/guard';
import { deleteProject, getProjectById, updateProject } from '@/lib/data';

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) return NextResponse.json({ error: 'invalid id' }, { status: 400 });

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'invalid body' }, { status: 400 });
  }

  const project = updateProject(numericId, body as never);
  if (!project) return NextResponse.json({ error: 'not found' }, { status: 404 });
  return NextResponse.json({ ok: true, project });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { id } = await params;
  const numericId = Number(id);
  if (!getProjectById(numericId)) return NextResponse.json({ error: 'not found' }, { status: 404 });

  deleteProject(numericId);
  return NextResponse.json({ ok: true });
}
