import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getProjectBySlug, listProjects } from '@/lib/data';
import { getDict, bi, formatNumber, isLocale } from '@/lib/i18n';
import { href, categoryLabel, statusLabel } from '@/lib/site';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const title = bi(locale, project.title_fa, project.title_en);
  const description = bi(locale, project.summary_fa, project.summary_en);
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/projects/${slug}`,
      languages: {
        fa: `/fa/projects/${slug}`,
        en: `/en/projects/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      images: project.cover_url ? [project.cover_url] : undefined,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();

  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const t = getDict(locale);
  const all = listProjects();
  const index = all.findIndex((item) => item.id === project.id);
  const next = all[(index + 1) % all.length];

  const title = bi(locale, project.title_fa, project.title_en);
  const summary = bi(locale, project.summary_fa, project.summary_en);
  const body = bi(locale, project.body_fa, project.body_en);
  const tech = project.tech.split(',').map((item) => item.trim()).filter(Boolean);

  return (
    <>
      <header className="page-hero">
        <div className="shell page-hero__inner">
          <Link href={href(locale, '/projects')} className="link-arrow">
            <span className="arrow" aria-hidden="true" style={{ transform: 'rotate(180deg)' }}>
              →
            </span>
            {t.projects.back}
          </Link>
          <p className="eyebrow" style={{ marginBlockStart: '1rem' }}>
            <span className="eyebrow__index">{formatNumber(locale, String(index + 1).padStart(2, '0'))}</span>
            <span>{categoryLabel(project.category, locale)}</span>
          </p>
          <h1 className="page-hero__title">{title}</h1>
          {summary ? <p className="page-hero__lead">{summary}</p> : null}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {project.featured ? <span className="pill">{t.projects.featured}</span> : null}
            <span className="pill">{statusLabel(project.status, locale)}</span>
            {project.year ? <span className="pill">{formatNumber(locale, project.year)}</span> : null}
            {project.demo ? <span className="pill">{t.projects.demoNote}</span> : null}
          </div>
        </div>
      </header>

      <section className="section section--flush">
        <div className="shell">
          {project.cover_url ? (
            <div className="detail__cover">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.cover_url} alt={title} loading="eager" decoding="async" />
            </div>
          ) : null}

          <div className="detail__grid" style={{ marginBlockStart: 'clamp(2rem, 4vw, 3rem)' }}>
            <div>
              <h2 className="eyebrow" style={{ marginBlockEnd: '1rem' }}>
                {t.projects.overview}
              </h2>
              <div className="prose">
                {body
                  ? body.split('\n').filter(Boolean).map((paragraph, i) => <p key={i}>{paragraph}</p>)
                  : <p>{summary}</p>}
              </div>

              {project.gallery.length ? (
                <div className="detail__gallery">
                  {project.gallery.map((src) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={src} src={src} alt={`${title} — ${t.projects.gallery}`} loading="lazy" />
                  ))}
                </div>
              ) : null}
            </div>

            <aside>
              <div className="detail__meta">
                <div className="meta-row">
                  <span className="meta-row__key">{t.projects.tech}</span>
                  <span className="meta-row__value">
                    {tech.length ? tech.map((item) => <span className="chip" key={item}>{item}</span>) : '—'}
                  </span>
                </div>
                <div className="meta-row">
                  <span className="meta-row__key">{t.projects.year}</span>
                  <span className="meta-row__value">{formatNumber(locale, project.year) || '—'}</span>
                </div>
                <div className="meta-row">
                  <span className="meta-row__key">{t.projects.status}</span>
                  <span className="meta-row__value">{statusLabel(project.status, locale)}</span>
                </div>
                <div className="meta-row">
                  <span className="meta-row__key">{t.projects.filter}</span>
                  <span className="meta-row__value">{categoryLabel(project.category, locale)}</span>
                </div>
              </div>

              <div className="detail__actions">
                {project.live_url ? (
                  <a className="btn btn--solid" href={project.live_url} target="_blank" rel="noreferrer">
                    {t.projects.live}
                  </a>
                ) : null}
                {project.repo_url ? (
                  <a className="btn btn--outline" href={project.repo_url} target="_blank" rel="noreferrer">
                    {t.projects.repo}
                  </a>
                ) : null}
              </div>
            </aside>
          </div>

          {next && next.id !== project.id ? (
            <div className="detail__next">
              <span className="eyebrow">{t.projects.next}</span>
              <Link href={href(locale, `/projects/${next.slug}`)} className="link-arrow detail__next-title">
                {bi(locale, next.title_fa, next.title_en)}
                <span className="arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
