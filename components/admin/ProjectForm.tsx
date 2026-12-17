'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CATEGORIES, STATUSES } from '@/lib/site';
import type { Project } from '@/lib/data';
import UploadButton from './UploadButton';

type FormState = {
  title_fa: string;
  title_en: string;
  slug: string;
  category: string;
  status: string;
  year: string;
  tech: string;
  featured: boolean;
  cover_url: string;
  gallery: string[];
  summary_fa: string;
  summary_en: string;
  body_fa: string;
  body_en: string;
  live_url: string;
  repo_url: string;
};

function initialState(project?: Project): FormState {
  return {
    title_fa: project?.title_fa || '',
    title_en: project?.title_en || '',
    slug: project?.slug || '',
    category: project?.category || 'web-design',
    status: project?.status || 'completed',
    year: project?.year || String(new Date().getFullYear()),
    tech: project?.tech || '',
    featured: Boolean(project?.featured),
    cover_url: project?.cover_url || '',
    gallery: project?.gallery || [],
    summary_fa: project?.summary_fa || '',
    summary_en: project?.summary_en || '',
    body_fa: project?.body_fa || '',
    body_en: project?.body_en || '',
    live_url: project?.live_url || '',
    repo_url: project?.repo_url || '',
  };
}

export default function ProjectForm({ locale, project }: { locale: string; project?: Project }) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(() => initialState(project));
  const [status, setStatus] = useState<'idle' | 'saving' | 'error'>('idle');
  const [message, setMessage] = useState('');

  function set<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((previous) => ({ ...previous, [key]: value }));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setStatus('saving');
    setMessage('');

    if (!form.title_fa.trim() && !form.title_en.trim()) {
      setStatus('error');
      setMessage('Add a title in at least one language.');
      return;
    }

    try {
      const response = await fetch(
        project ? `/api/admin/projects/${project.id}` : '/api/admin/projects',
        {
          method: project ? 'PATCH' : 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(form),
        },
      );

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        throw new Error(payload.error || 'Could not save the project.');
      }

      router.push(`/${locale}/admin`);
      router.refresh();
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Could not save the project.');
    }
  }

  async function remove() {
    if (!project) return;
    if (!window.confirm(`Delete “${project.title_en || project.title_fa}”? This cannot be undone.`)) return;

    setStatus('saving');
    try {
      const response = await fetch(`/api/admin/projects/${project.id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Delete failed');
      router.push(`/${locale}/admin`);
      router.refresh();
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'Delete failed');
    }
  }

  return (
    <form className="studio-form" onSubmit={submit}>
      <div className="studio-split">
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div className="studio-card">
            <div className="studio-pair">
              <div className="studio-pair__col">
                <span className="studio-pair__lang">English</span>
                <div className="studio-field">
                  <label className="studio-label" htmlFor="title_en">
                    Title
                  </label>
                  <input
                    id="title_en"
                    className="studio-input"
                    value={form.title_en}
                    onChange={(event) => set('title_en', event.target.value)}
                  />
                </div>
                <div className="studio-field">
                  <label className="studio-label" htmlFor="summary_en">
                    Short description
                  </label>
                  <textarea
                    id="summary_en"
                    className="studio-textarea"
                    style={{ minHeight: 80 }}
                    value={form.summary_en}
                    onChange={(event) => set('summary_en', event.target.value)}
                  />
                </div>
                <div className="studio-field">
                  <label className="studio-label" htmlFor="body_en">
                    Full description
                  </label>
                  <textarea
                    id="body_en"
                    className="studio-textarea"
                    value={form.body_en}
                    onChange={(event) => set('body_en', event.target.value)}
                  />
                </div>
              </div>

              <div className="studio-pair__col" dir="rtl">
                <span className="studio-pair__lang">فارسی</span>
                <div className="studio-field">
                  <label className="studio-label" htmlFor="title_fa">
                    عنوان
                  </label>
                  <input
                    id="title_fa"
                    className="studio-input"
                    value={form.title_fa}
                    onChange={(event) => set('title_fa', event.target.value)}
                  />
                </div>
                <div className="studio-field">
                  <label className="studio-label" htmlFor="summary_fa">
                    توضیح کوتاه
                  </label>
                  <textarea
                    id="summary_fa"
                    className="studio-textarea"
                    style={{ minHeight: 80 }}
                    value={form.summary_fa}
                    onChange={(event) => set('summary_fa', event.target.value)}
                  />
                </div>
                <div className="studio-field">
                  <label className="studio-label" htmlFor="body_fa">
                    توضیح کامل
                  </label>
                  <textarea
                    id="body_fa"
                    className="studio-textarea"
                    value={form.body_fa}
                    onChange={(event) => set('body_fa', event.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="studio-card">
            <div className="upload">
              <span className="studio-label">Cover image</span>
              <div className="upload__preview">
                {form.cover_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={form.cover_url} alt="Cover preview" />
                ) : (
                  <span>No cover yet — upload a JPG, PNG or WebP (max 8MB).</span>
                )}
              </div>
              <UploadButton label="Upload cover" onUploaded={(url) => set('cover_url', url)} />
              {form.cover_url ? (
                <button
                  type="button"
                  className="studio-btn studio-btn--sm studio-btn--danger"
                  onClick={() => set('cover_url', '')}
                >
                  Remove cover
                </button>
              ) : null}
            </div>

            <div className="upload" style={{ marginBlockStart: '1.25rem' }}>
              <span className="studio-label">Gallery images</span>
              <div className="upload__thumbs">
                {form.gallery.map((src) => (
                  <div className="upload__thumb" key={src}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="Gallery item" />
                    <button
                      type="button"
                      aria-label="Remove image"
                      onClick={() =>
                        set(
                          'gallery',
                          form.gallery.filter((item) => item !== src),
                        )
                      }
                    >
                      ×
                    </button>
                  </div>
                ))}
                {!form.gallery.length ? <span className="studio-muted">No gallery images yet.</span> : null}
              </div>
              <UploadButton
                label="Add gallery images"
                multiple
                onUploaded={(url) => setForm((prev) => ({ ...prev, gallery: [...prev.gallery, url] }))}
              />
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gap: '1rem' }}>
          <div className="studio-card">
            <div className="studio-field">
              <label className="studio-label" htmlFor="category">
                Category
              </label>
              <select
                id="category"
                className="studio-select"
                value={form.category}
                onChange={(event) => set('category', event.target.value)}
              >
                {CATEGORIES.map((category) => (
                  <option key={category.key} value={category.key}>
                    {category.en} — {category.fa}
                  </option>
                ))}
              </select>
            </div>

            <div className="studio-field">
              <label className="studio-label" htmlFor="status">
                Status
              </label>
              <select
                id="status"
                className="studio-select"
                value={form.status}
                onChange={(event) => set('status', event.target.value)}
              >
                {STATUSES.map((item) => (
                  <option key={item.key} value={item.key}>
                    {item.en} — {item.fa}
                  </option>
                ))}
              </select>
            </div>

            <div className="studio-field">
              <label className="studio-label" htmlFor="year">
                Year
              </label>
              <input
                id="year"
                className="studio-input"
                value={form.year}
                onChange={(event) => set('year', event.target.value)}
              />
            </div>

            <div className="studio-field">
              <label className="studio-label" htmlFor="tech">
                Technologies (comma separated)
              </label>
              <input
                id="tech"
                className="studio-input"
                value={form.tech}
                onChange={(event) => set('tech', event.target.value)}
                placeholder="HTML, CSS, Figma"
              />
            </div>

            <label className="studio-check" style={{ marginBlockStart: '0.75rem' }}>
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(event) => set('featured', event.target.checked)}
              />
              Featured project
            </label>
          </div>

          <div className="studio-card">
            <div className="studio-field">
              <label className="studio-label" htmlFor="slug">
                URL slug
              </label>
              <input
                id="slug"
                className="studio-input"
                value={form.slug}
                onChange={(event) => set('slug', event.target.value)}
                placeholder="auto from the English title"
              />
            </div>

            <div className="studio-field">
              <label className="studio-label" htmlFor="live_url">
                Live URL
              </label>
              <input
                id="live_url"
                className="studio-input"
                dir="ltr"
                value={form.live_url}
                onChange={(event) => set('live_url', event.target.value)}
                placeholder="https://"
              />
            </div>

            <div className="studio-field">
              <label className="studio-label" htmlFor="repo_url">
                GitHub URL
              </label>
              <input
                id="repo_url"
                className="studio-input"
                dir="ltr"
                value={form.repo_url}
                onChange={(event) => set('repo_url', event.target.value)}
                placeholder="https://github.com/"
              />
            </div>
          </div>
        </div>
      </div>

      {message ? <p className="studio-alert studio-alert--error">{message}</p> : null}

      <div className="studio-actions">
        <button className="studio-btn studio-btn--primary" type="submit" disabled={status === 'saving'}>
          {status === 'saving' ? 'Saving…' : project ? 'Save changes' : 'Create project'}
        </button>
        <Link className="studio-btn" href={`/${locale}/admin`}>
          Cancel
        </Link>
        {project ? (
          <button
            type="button"
            className="studio-btn studio-btn--danger"
            onClick={remove}
            style={{ marginInlineStart: 'auto' }}
          >
            Delete project
          </button>
        ) : null}
      </div>
    </form>
  );
}
