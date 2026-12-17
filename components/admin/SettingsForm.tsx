'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import UploadButton from './UploadButton';

type Settings = Record<string, string>;

const TEXT_FIELDS: { key: string; label: string; hint?: string; ltr?: boolean; area?: boolean }[] = [
  { key: 'about_lead_en', label: 'About lead (English)', area: true },
  { key: 'about_lead_fa', label: 'About lead (فارسی)', area: true },
  { key: 'contact_email', label: 'Contact email', ltr: true },
  { key: 'contact_phone', label: 'Phone / Telegram number', ltr: true },
  { key: 'instagram_url', label: 'Instagram URL', ltr: true },
  { key: 'github_url', label: 'GitHub URL', ltr: true },
  { key: 'linkedin_url', label: 'LinkedIn URL', ltr: true },
  { key: 'telegram_url', label: 'Telegram URL', ltr: true },
];

export default function SettingsForm({ settings }: { settings: Settings }) {
  const router = useRouter();
  const [values, setValues] = useState<Settings>(settings);
  const [status, setStatus] = useState<'idle' | 'saving' | 'ok' | 'error'>('idle');

  function set(key: string, value: string) {
    setValues((previous) => ({ ...previous, [key]: value }));
  }

  async function save() {
    setStatus('saving');
    const response = await fetch('/api/admin/content', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ kind: 'settings', values }),
    });
    setStatus(response.ok ? 'ok' : 'error');
    if (response.ok) router.refresh();
  }

  return (
    <section className="studio-card">
      <div className="studio__head" style={{ marginBlockEnd: '1rem' }}>
        <div>
          <h2 className="studio__title" style={{ fontSize: '1.1rem' }}>
            Site identity
          </h2>
          <p className="studio__sub">Portrait, contact details and social links.</p>
        </div>
      </div>

      <div className="studio-grid-2">
        <div className="upload">
          <span className="studio-label">Portrait</span>
          <div className="upload__preview">
            {values.portrait_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={values.portrait_url} alt="Portrait preview" />
            ) : (
              <span>No portrait yet — the site shows an elegant placeholder frame.</span>
            )}
          </div>
          <UploadButton label="Upload portrait" onUploaded={(url) => set('portrait_url', url)} />
          {values.portrait_url ? (
            <button
              type="button"
              className="studio-btn studio-btn--sm studio-btn--danger"
              onClick={() => set('portrait_url', '')}
            >
              Remove portrait
            </button>
          ) : null}
        </div>

        <div className="upload">
          <span className="studio-label">CV file</span>
          <div className="upload__preview" style={{ minHeight: 80 }}>
            {values.cv_url ? (
              <a href={values.cv_url} target="_blank" rel="noreferrer">
                Current CV file ↗
              </a>
            ) : (
              <span>
                No file uploaded — the Download CV button generates an HTML CV from this site&apos;s data.
              </span>
            )}
          </div>
          <UploadButton
            label="Upload PDF"
            accept="application/pdf"
            onUploaded={(url) => set('cv_url', url)}
          />
          {values.cv_url ? (
            <button
              type="button"
              className="studio-btn studio-btn--sm studio-btn--danger"
              onClick={() => set('cv_url', '')}
            >
              Remove file
            </button>
          ) : null}
        </div>
      </div>

      <div className="studio-grid-2" style={{ marginBlockStart: '1rem' }}>
        {TEXT_FIELDS.map((field) => (
          <div className="studio-field" key={field.key}>
            <label className="studio-label" htmlFor={`setting-${field.key}`}>
              {field.label}
            </label>
            {field.area ? (
              <textarea
                id={`setting-${field.key}`}
                className="studio-textarea"
                style={{ minHeight: 80 }}
                value={values[field.key] || ''}
                onChange={(event) => set(field.key, event.target.value)}
                dir={field.key.endsWith('_fa') ? 'rtl' : 'ltr'}
              />
            ) : (
              <input
                id={`setting-${field.key}`}
                className="studio-input"
                dir={field.ltr ? 'ltr' : undefined}
                value={values[field.key] || ''}
                onChange={(event) => set(field.key, event.target.value)}
              />
            )}
          </div>
        ))}
      </div>

      <div className="studio-actions">
        <button type="button" className="studio-btn studio-btn--primary" onClick={save} disabled={status === 'saving'}>
          {status === 'saving' ? 'Saving…' : 'Save identity'}
        </button>
        {status === 'ok' ? <span className="studio-alert studio-alert--ok">Saved.</span> : null}
        {status === 'error' ? <span className="studio-alert studio-alert--error">Could not save.</span> : null}
      </div>
    </section>
  );
}
