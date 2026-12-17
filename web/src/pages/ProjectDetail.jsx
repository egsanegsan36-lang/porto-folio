import { Link, useParams } from 'react-router-dom';

import { useI18n } from '../lib/i18n.jsx';
import { useContent } from '../lib/content.jsx';
import { useSeo } from '../lib/seo.js';
import { ArrowLink, CoverArt, Pill, Reveal, StatusBadge, TechChips, pickOption } from '../components/ui.jsx';
import { ArrowLeft, ArrowUpRight, GitHub } from '../components/Icons.jsx';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { t, L, lang, n, path } = useI18n();
  const { data } = useContent();
  const project = (data.projects || []).find((item) => item.slug === slug);

  useSeo({
    title: project
      ? `${L(project.title)} — ${L(data.profile?.name)}`
      : t('common.notFound'),
    description: project ? L(project.summary) : '',
    path: `projects/${slug}`,
    image: project?.cover
  });

  if (!project) {
    return (
      <section className="section">
        <div className="shell empty">
          <h1>{t('common.notFound')}</h1>
          <p>{t('common.notFoundHint')}</p>
          <ArrowLink to={path('projects')}>{t('action.viewAll')}</ArrowLink>
        </div>
      </section>
    );
  }

  const category = pickOption(data.categories, project.category, lang);
  const paragraphs = Array.isArray(project.description?.[lang])
    ? project.description[lang]
    : project.description?.[lang]
      ? [project.description[lang]]
      : [];
  const related = (data.projects || [])
    .filter((item) => item.id !== project.id)
    .slice(0, 2);
  const gallery = (project.gallery || []).filter(Boolean);

  return (
    <article className="detail">
      <div className="shell">
        <Link className="detail__back" to={path('projects')}>
          <ArrowLeft />
          {t('action.viewAll')}
        </Link>

        <header className="detail__head" data-reveal>
          <div className="detail__tags">
            <Pill>{category}</Pill>
            {project.featured ? <span className="badge badge--accent">{t('common.featured')}</span> : null}
            {project.demo ? <span className="badge">{t('common.demo')}</span> : null}
            <StatusBadge options={data.statuses} id={project.status} lang={lang} />
          </div>
          <h1 className="detail__title">{L(project.title)}</h1>
          <p className="detail__summary">{L(project.summary)}</p>
        </header>

        <Reveal className="detail__media">
          <CoverArt project={project} index={0} />
        </Reveal>

        <div className="detail__grid">
          <div className="detail__body">
            <h2 className="detail__h2">{t('projects.overview')}</h2>
            {paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <aside className="detail__aside">
            <dl className="detail__facts">
              <div>
                <dt>{t('projects.year')}</dt>
                <dd>{n(project.year)}</dd>
              </div>
              <div>
                <dt>{t('common.status')}</dt>
                <dd>{pickOption(data.statuses, project.status, lang)}</dd>
              </div>
              <div>
                <dt>{t('projects.filter')}</dt>
                <dd>{category}</dd>
              </div>
            </dl>

            <div className="detail__stack">
              <h3 className="detail__h3">{t('projects.stack')}</h3>
              <TechChips items={project.tech || []} />
            </div>

            <div className="detail__links">
              <h3 className="detail__h3">{t('projects.links')}</h3>
              {project.liveUrl || project.repoUrl ? (
                <div className="detail__link-row">
                  {project.liveUrl ? (
                    <a className="btn btn--ghost btn--sm" href={project.liveUrl} target="_blank" rel="noreferrer noopener">
                      {t('action.live')}
                      <ArrowUpRight />
                    </a>
                  ) : null}
                  {project.repoUrl ? (
                    <a className="btn btn--ghost btn--sm" href={project.repoUrl} target="_blank" rel="noreferrer noopener">
                      <GitHub />
                      {t('action.source')}
                    </a>
                  ) : null}
                </div>
              ) : (
                <p className="detail__muted">{t('projects.noLinks')}</p>
              )}
            </div>
          </aside>
        </div>

        {gallery.length ? (
          <div className="detail__gallery">
            {gallery.map((image) => (
              <img key={image} src={image} alt="" loading="lazy" decoding="async" />
            ))}
          </div>
        ) : null}

        {related.length ? (
          <footer className="detail__related">
            <h2 className="detail__h2">{t('projects.related')}</h2>
            <div className="detail__related-grid">
              {related.map((item) => (
                <Link key={item.id} to={path(`projects/${item.slug}`)} className="related">
                  <CoverArt project={item} index={1} />
                  <span className="related__title">{L(item.title)}</span>
                  <span className="related__meta">{pickOption(data.categories, item.category, lang)}</span>
                </Link>
              ))}
            </div>
          </footer>
        ) : null}
      </div>
    </article>
  );
}
