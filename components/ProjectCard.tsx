'use client';

import Link from 'next/link';
import { getDict, bi, formatNumber, type Locale } from '@/lib/i18n';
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
  const summary = bi(locale, project.summary_fa, project.summary_en);
  const tech = project.tech
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  const url = href(locale, `/projects/${project.slug}`);

  return (
    <article className="project-card">
      <Link href={url} className="project-card__media" aria-label={`${t.projects.view}: ${title}`}>
        {project.cover_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={project.cover_url} alt={title} loading="lazy" decoding="async" />
        ) : (
          <span className="portrait-ph" aria-hidden="true">
            <span className="portrait-ph__monogram">{String(index + 1).padStart(2, '0')}</span>
          </span>
        )}
        <span className="project-card__num" aria-hidden="true">
          {formatNumber(locale, String(index + 1).padStart(2, '0'))}
        </span>
        {project.demo ? <span className="project-card__badge">{t.projects.demoNote}</span> : null}
        <span className="project-card__view" aria-hidden="true">
          ↗
        </span>
      </Link>

      <div className="project-card__body">
        <div className="project-card__head">
          <h3 className="project-card__title">
            <Link href={url}>{title}</Link>
          </h3>
          <span className="project-card__year">{formatNumber(locale, project.year)}</span>
        </div>

        <p className="project-card__cat">
          {categoryLabel(project.category, locale)}
          {project.featured ? ` · ${t.projects.featured}` : ''}
        </p>

        {summary ? <p className="project-card__summary">{summary}</p> : null}

        {tech.length ? (
          <ul className="project-card__tech">
            {tech.map((item) => (
              <li className="chip" key={item}>
                {item}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="project-card__actions">
          <Link href={url} className="link-arrow">
            {t.projects.view}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </Link>
          <Link href={url} className="btn btn--text">
            {t.projects.details}
          </Link>
        </div>
      </div>
    </article>
  );
}
