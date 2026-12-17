import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/guard';
import {
  deleteExperience,
  deleteTestimonial,
  saveExperience,
  saveSettings,
  saveTestimonial,
} from '@/lib/data';

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'invalid body' }, { status: 400 });
  }

  const kind = String(body.kind || '');
  const id = body.id ? Number(body.id) : undefined;
  const values = (body.values || {}) as Record<string, unknown>;

  switch (kind) {
    case 'settings': {
      const settings = saveSettings(
        Object.fromEntries(Object.entries(values).map(([key, value]) => [key, String(value ?? '')])),
      );
      return NextResponse.json({ ok: true, settings });
    }
    case 'testimonial': {
      saveTestimonial(values as never, id);
      return NextResponse.json({ ok: true });
    }
    case 'delete-testimonial': {
      if (!id) return NextResponse.json({ error: 'id required' }, { status: 422 });
      deleteTestimonial(id);
      return NextResponse.json({ ok: true });
    }
    case 'experience': {
      saveExperience(values as never, id);
      return NextResponse.json({ ok: true });
    }
    case 'delete-experience': {
      if (!id) return NextResponse.json({ error: 'id required' }, { status: 422 });
      deleteExperience(id);
      return NextResponse.json({ ok: true });
    }
    default:
      return NextResponse.json({ error: 'unknown kind' }, { status: 400 });
  }
}
