'use client';

import Link from 'next/link';
import { getDict, bi, type Locale } from '@/lib/i18n';
import { href, categoryLabel } from '@/lib/site';
import type { Project } from '@/lib/data';

export default function ProjectCard({
  project,
  locale,
  index,
}: {
  project: Project;
  locale: Locale;
  index: number;
}) {
  const t = getDict(locale);
  const title = bi(locale, project.title_fa, project.title_en) || project.slug;
  const url = href(locale, `/projects/${project.slug}`);

  return (
    <article
      className="project-card"
      style={{ animationDelay: `${Math.min(index, 8) * 70}ms` }}
    >
      <Link href={url} className="project-card__media" aria-label={`${t.projects.view}: ${title}`}>
        {project.cover_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.cover_url} alt={title} loading="lazy" decoding="async" />
        ) : (
          <span className="portrait-ph" aria-hidden="true">
            <span className="portrait-ph__monogram">{String(index + 1).padStart(2, '0')}</span>
          </span>
        )}
        {project.demo ? <span className="project-card__badge">{t.projects.demoNote}</span> : null}
      </Link>

      <div className="project-card__body">
        <h3 className="project-card__title">
          <Link href={url}>{title}</Link>
        </h3>
        <p className="project-card__cat">{categoryLabel(project.category, locale)}</p>
      </div>
    </article>
  );
}
