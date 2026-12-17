import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/guard';
import { deleteMessage } from '@/lib/data';

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const denied = await requireAdmin();
  if (denied) return denied;

  const { id } = await params;
  const numericId = Number(id);
  if (!Number.isFinite(numericId)) return NextResponse.json({ error: 'invalid id' }, { status: 400 });

  deleteMessage(numericId);
  return NextResponse.json({ ok: true });
}
