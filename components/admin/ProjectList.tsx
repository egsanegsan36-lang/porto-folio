'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Project } from '@/lib/data';
import { categoryLabel, statusLabel } from '@/lib/site';

export default function ProjectList({
  projects,
  locale,
}: {
  projects: Project[];
  locale: string;
}) {
  const [items, setItems] = useState<Project[]>(projects);
  const [busy, setBusy] = useState(false);
  const router = useRouter();

  async function move(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= items.length || busy) return;

    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    setItems(next);
    setBusy(true);

    await fetch('/api/admin/projects/reorder', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ids: next.map((project) => project.id) }),
    });

    setBusy(false);
    router.refresh();
  }

  async function remove(project: Project) {
    if (busy) return;
    if (!window.confirm(`Delete “${project.title_en || project.title_fa}”? This cannot be undone.`)) return;

    setBusy(true);
    const response = await fetch(`/api/admin/projects/${project.id}`, { method: 'DELETE' });
    if (response.ok) {
      setItems((previous) => previous.filter((item) => item.id !== project.id));
    }
    setBusy(false);
    router.refresh();
  }

  if (!items.length) {
    return (
      <div className="studio-card">
        <p className="studio-muted">No projects yet. Create the first one.</p>
      </div>
    );
  }

  return (
    <div className="studio-list">
      {items.map((project, index) => (
        <div className="studio-row" key={project.id}>
          <div className="studio-row__order">
            <button
              type="button"
              className="studio-btn studio-btn--sm"
              aria-label="Move up"
              disabled={index === 0 || busy}
              onClick={() => move(index, -1)}
            >
              ↑
            </button>
            <button
              type="button"
              className="studio-btn studio-btn--sm"
              aria-label="Move down"
              disabled={index === items.length - 1 || busy}
              onClick={() => move(index, 1)}
            >
              ↓
            </button>
          </div>

          <div className="studio-row__thumb">
            {project.cover_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={project.cover_url} alt="" />
            ) : (
              <span>{String(index + 1).padStart(2, '0')}</span>
            )}
          </div>

          <div>
            <div className="studio-row__title">
              {project.title_en || project.title_fa}
              {project.featured ? <span className="badge badge--solid">Featured</span> : null}
              {project.demo ? <span className="badge">Demo</span> : null}
            </div>
            <div className="studio-row__meta">
              <span>{categoryLabel(project.category, 'en')}</span>
              <span>{statusLabel(project.status, 'en')}</span>
              {project.year ? <span>{project.year}</span> : null}
              <span>/{project.slug}</span>
            </div>
          </div>

          <div className="studio-row__actions">
            <Link className="studio-btn studio-btn--sm" href={`/${locale}/admin/projects/${project.id}`}>
              Edit
            </Link>
            <button
              type="button"
              className="studio-btn studio-btn--sm studio-btn--danger"
              onClick={() => remove(project)}
              disabled={busy}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
