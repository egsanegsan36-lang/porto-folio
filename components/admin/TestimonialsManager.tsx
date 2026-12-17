'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Testimonial } from '@/lib/data';

type Draft = {
  name: string;
  role_fa: string;
  role_en: string;
  quote_fa: string;
  quote_en: string;
  visible: boolean;
};

const EMPTY: Draft = { name: '', role_fa: '', role_en: '', quote_fa: '', quote_en: '', visible: true };

export default function TestimonialsManager({ items }: { items: Testimonial[] }) {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  function set<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((previous) => ({ ...previous, [key]: value }));
  }

  function startEdit(item: Testimonial) {
    setEditingId(item.id);
    setDraft({
      name: item.name,
      role_fa: item.role_fa,
      role_en: item.role_en,
      quote_fa: item.quote_fa,
      quote_en: item.quote_en,
      visible: item.visible,
    });
  }

  async function save() {
    if (!draft.name.trim() || (!draft.quote_fa.trim() && !draft.quote_en.trim())) return;
    setBusy(true);
    await fetch('/api/admin/content', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ kind: 'testimonial', id: editingId ?? undefined, values: draft }),
    });
    setBusy(false);
    setDraft(EMPTY);
    setEditingId(null);
    router.refresh();
  }

  async function toggle(item: Testimonial) {
    setBusy(true);
    await fetch('/api/admin/content', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ kind: 'testimonial', id: item.id, values: { visible: !item.visible } }),
    });
    setBusy(false);
    router.refresh();
  }

  async function remove(id: number) {
    if (!window.confirm('Delete this testimonial?')) return;
    setBusy(true);
    await fetch('/api/admin/content', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ kind: 'delete-testimonial', id }),
    });
    setBusy(false);
    router.refresh();
  }

  return (
    <section className="studio-card" style={{ marginBlockStart: '1rem' }}>
      <div className="studio__head" style={{ marginBlockEnd: '1rem' }}>
        <div>
          <h2 className="studio__title" style={{ fontSize: '1.1rem' }}>
            Testimonials
          </h2>
          <p className="studio__sub">
            Only genuine quotes. With none added, the public section stays hidden.
          </p>
        </div>
      </div>

      {items.length ? (
        <div className="studio-list">
          {items.map((item) => (
            <div className="studio-row" key={item.id} style={{ gridTemplateColumns: 'minmax(0,1fr) auto' }}>
              <div>
                <div className="studio-row__title">
                  {item.name}
                  {!item.visible ? <span className="badge">Hidden</span> : null}
                </div>
                <div className="studio-row__meta">
                  <span>{item.role_en || item.role_fa || '—'}</span>
                </div>
                <p className="studio-muted" style={{ marginBlock: '0.35rem 0' }}>
                  {(item.quote_en || item.quote_fa).slice(0, 120)}
                  {(item.quote_en || item.quote_fa).length > 120 ? '…' : ''}
                </p>
              </div>
              <div className="studio-row__actions">
                <button type="button" className="studio-btn studio-btn--sm" onClick={() => startEdit(item)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="studio-btn studio-btn--sm"
                  onClick={() => toggle(item)}
                  disabled={busy}
                >
                  {item.visible ? 'Hide' : 'Show'}
                </button>
                <button
                  type="button"
                  className="studio-btn studio-btn--sm studio-btn--danger"
                  onClick={() => remove(item.id)}
                  disabled={busy}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="studio-muted">No testimonials yet.</p>
      )}

      <hr style={{ border: 0, borderTop: '1px solid #e2ded8', margin: '1.25rem 0' }} />

      <p className="studio-label">{editingId ? 'Editing testimonial' : 'New testimonial'}</p>

      <div className="studio-grid-3" style={{ marginBlockStart: '0.5rem' }}>
        <div className="studio-field">
          <label className="studio-label">Name</label>
          <input className="studio-input" value={draft.name} onChange={(e) => set('name', e.target.value)} />
        </div>
        <div className="studio-field">
          <label className="studio-label">Role (English)</label>
          <input className="studio-input" value={draft.role_en} onChange={(e) => set('role_en', e.target.value)} />
        </div>
        <div className="studio-field">
          <label className="studio-label">Role (فارسی)</label>
          <input className="studio-input" value={draft.role_fa} onChange={(e) => set('role_fa', e.target.value)} dir="rtl" />
        </div>
      </div>

      <div className="studio-pair" style={{ marginBlockStart: '0.75rem' }}>
        <div className="studio-pair__col">
          <span className="studio-pair__lang">English</span>
          <textarea
            className="studio-textarea"
            value={draft.quote_en}
            onChange={(e) => set('quote_en', e.target.value)}
            placeholder="Quote"
          />
        </div>
        <div className="studio-pair__col" dir="rtl">
          <span className="studio-pair__lang">فارسی</span>
          <textarea
            className="studio-textarea"
            value={draft.quote_fa}
            onChange={(e) => set('quote_fa', e.target.value)}
            placeholder="نظر"
          />
        </div>
      </div>

      <label className="studio-check" style={{ marginBlockStart: '0.75rem' }}>
        <input type="checkbox" checked={draft.visible} onChange={(e) => set('visible', e.target.checked)} />
        Visible on the site
      </label>

      <div className="studio-actions">
        <button type="button" className="studio-btn studio-btn--primary" onClick={save} disabled={busy}>
          {editingId ? 'Save testimonial' : 'Add testimonial'}
        </button>
        {editingId ? (
          <button
            type="button"
            className="studio-btn"
            onClick={() => {
              setEditingId(null);
              setDraft(EMPTY);
            }}
          >
            Cancel
          </button>
        ) : null}
      </div>
    </section>
  );
}
