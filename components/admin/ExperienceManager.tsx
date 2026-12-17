'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Experience } from '@/lib/data';

type Draft = {
  kind: 'education' | 'experience';
  title_fa: string;
  title_en: string;
  org_fa: string;
  org_en: string;
  start_label: string;
  end_label: string;
  desc_fa: string;
  desc_en: string;
};

const EMPTY: Draft = {
  kind: 'experience',
  title_fa: '',
  title_en: '',
  org_fa: '',
  org_en: '',
  start_label: '',
  end_label: '',
  desc_fa: '',
  desc_en: '',
};

export default function ExperienceManager({
  education,
  experience,
}: {
  education: Experience[];
  experience: Experience[];
}) {
  const router = useRouter();
  const [draft, setDraft] = useState<Draft>(EMPTY);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  function set<K extends keyof Draft>(key: K, value: Draft[K]) {
    setDraft((previous) => ({ ...previous, [key]: value }));
  }

  function startEdit(entry: Experience) {
    setEditingId(entry.id);
    setDraft({
      kind: entry.kind,
      title_fa: entry.title_fa,
      title_en: entry.title_en,
      org_fa: entry.org_fa,
      org_en: entry.org_en,
      start_label: entry.start_label,
      end_label: entry.end_label,
      desc_fa: entry.desc_fa,
      desc_en: entry.desc_en,
    });
  }

  async function save() {
    if (!draft.title_fa.trim() && !draft.title_en.trim()) return;
    setBusy(true);
    await fetch('/api/admin/content', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ kind: 'experience', id: editingId ?? undefined, values: draft }),
    });
    setBusy(false);
    setDraft(EMPTY);
    setEditingId(null);
    router.refresh();
  }

  async function remove(id: number) {
    if (!window.confirm('Delete this entry?')) return;
    setBusy(true);
    await fetch('/api/admin/content', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ kind: 'delete-experience', id }),
    });
    setBusy(false);
    router.refresh();
  }

  const renderList = (items: Experience[], label: string) => (
    <div style={{ marginBlockStart: '0.75rem' }}>
      <p className="studio-label">{label}</p>
      {items.length ? (
        <div className="studio-list" style={{ marginBlockStart: '0.4rem' }}>
          {items.map((entry) => (
            <div className="studio-row" key={entry.id} style={{ gridTemplateColumns: 'minmax(0,1fr) auto' }}>
              <div>
                <div className="studio-row__title">{entry.title_en || entry.title_fa}</div>
                <div className="studio-row__meta">
                  {entry.org_en || entry.org_fa ? <span>{entry.org_en || entry.org_fa}</span> : null}
                  <span>{[entry.start_label, entry.end_label].filter(Boolean).join(' — ') || 'no dates'}</span>
                </div>
              </div>
              <div className="studio-row__actions">
                <button type="button" className="studio-btn studio-btn--sm" onClick={() => startEdit(entry)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="studio-btn studio-btn--sm studio-btn--danger"
                  onClick={() => remove(entry.id)}
                  disabled={busy}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="studio-muted">Nothing here yet.</p>
      )}
    </div>
  );

  return (
    <section className="studio-card" style={{ marginBlockStart: '1rem' }}>
      <div className="studio__head" style={{ marginBlockEnd: '1rem' }}>
        <div>
          <h2 className="studio__title" style={{ fontSize: '1.1rem' }}>
            Education &amp; experience
          </h2>
          <p className="studio__sub">Only real entries — the public site hides what does not exist.</p>
        </div>
      </div>

      {renderList(education, 'Education')}
      {renderList(experience, 'Experience')}

      <hr style={{ border: 0, borderTop: '1px solid #e2ded8', margin: '1.25rem 0' }} />

      <p className="studio-label">{editingId ? 'Editing entry' : 'New entry'}</p>

      <div className="studio-grid-3" style={{ marginBlockStart: '0.5rem' }}>
        <div className="studio-field">
          <label className="studio-label">Type</label>
          <select
            className="studio-select"
            value={draft.kind}
            onChange={(event) => set('kind', event.target.value as Draft['kind'])}
          >
            <option value="education">Education</option>
            <option value="experience">Experience</option>
          </select>
        </div>
        <div className="studio-field">
          <label className="studio-label">Start label</label>
          <input
            className="studio-input"
            value={draft.start_label}
            onChange={(event) => set('start_label', event.target.value)}
            placeholder="2024"
          />
        </div>
        <div className="studio-field">
          <label className="studio-label">End label</label>
          <input
            className="studio-input"
            value={draft.end_label}
            onChange={(event) => set('end_label', event.target.value)}
            placeholder="Present"
          />
        </div>
      </div>

      <div className="studio-pair" style={{ marginBlockStart: '0.75rem' }}>
        <div className="studio-pair__col">
          <span className="studio-pair__lang">English</span>
          <div className="studio-field">
            <label className="studio-label">Title</label>
            <input className="studio-input" value={draft.title_en} onChange={(e) => set('title_en', e.target.value)} />
          </div>
          <div className="studio-field">
            <label className="studio-label">Institution / company</label>
            <input className="studio-input" value={draft.org_en} onChange={(e) => set('org_en', e.target.value)} />
          </div>
          <div className="studio-field">
            <label className="studio-label">Description</label>
            <textarea
              className="studio-textarea"
              style={{ minHeight: 80 }}
              value={draft.desc_en}
              onChange={(e) => set('desc_en', e.target.value)}
            />
          </div>
        </div>
        <div className="studio-pair__col" dir="rtl">
          <span className="studio-pair__lang">فارسی</span>
          <div className="studio-field">
            <label className="studio-label">عنوان</label>
            <input className="studio-input" value={draft.title_fa} onChange={(e) => set('title_fa', e.target.value)} />
          </div>
          <div className="studio-field">
            <label className="studio-label">موسسه / شرکت</label>
            <input className="studio-input" value={draft.org_fa} onChange={(e) => set('org_fa', e.target.value)} />
          </div>
          <div className="studio-field">
            <label className="studio-label">توضیح</label>
            <textarea
              className="studio-textarea"
              style={{ minHeight: 80 }}
              value={draft.desc_fa}
              onChange={(e) => set('desc_fa', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="studio-actions">
        <button type="button" className="studio-btn studio-btn--primary" onClick={save} disabled={busy}>
          {editingId ? 'Save entry' : 'Add entry'}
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
