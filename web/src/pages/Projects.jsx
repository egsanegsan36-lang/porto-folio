import { useMemo, useState } from 'react';

import { useI18n } from '../lib/i18n.jsx';
import { useContent } from '../lib/content.jsx';
import { useSeo } from '../lib/seo.js';
import { PageIntro } from '../components/sections.jsx';
import { ProjectCard, pickOption } from '../components/ui.jsx';
import { Search } from '../components/Icons.jsx';

const SORTS = ['newest', 'oldest', 'featured', 'az'];

export default function Projects() {
  const { t, L, lang, n, path } = useI18n();
  const { data } = useContent();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('newest');

  useSeo({
    title: `${t('section.projects.title')} — ${L(data.profile?.name)}`,
    description: t('section.projects.lede'),
    path: 'projects'
  });

  const categoryLabel = (id) => pickOption(data.categories, id, lang);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = (data.projects || []).filter((project) => {
      if (category !== 'all' && project.category !== category) return false;
      if (!needle) return true;
      const haystack = [
        project.title?.fa,
        project.title?.en,
        project.summary?.fa,
        project.summary?.en,
        ...(project.tech || [])
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle);
    });

    return list.sort((a, b) => {
      if (sort === 'featured') return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      if (sort === 'az') {
        const left = (a.title?.[lang] || a.title?.en || '').toString();
        const right = (b.title?.[lang] || b.title?.en || '').toString();
        return left.localeCompare(right, lang === 'fa' ? 'fa' : 'en');
      }
      const diff = String(a.year || '').localeCompare(String(b.year || ''));
      return sort === 'oldest' ? diff : -diff;
    });
  }, [data.projects, query, category, sort, lang]);

  return (
    <>
      <PageIntro
        eyebrow={t('section.projects.eyebrow')}
        title={t('section.projects.title')}
        lede={t('section.projects.lede')}
      />

      <section className="section section--listing">
        <div className="shell">
          <div className="toolbar" data-reveal>
            <label className="search">
              <Search />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t('projects.search')}
                aria-label={t('projects.search')}
              />
            </label>

            <div className="filters" role="group" aria-label={t('projects.filter')}>
              <button
                type="button"
                className={`filter-chip ${category === 'all' ? 'is-on' : ''}`}
                onClick={() => setCategory('all')}
                aria-pressed={category === 'all'}
              >
                {t('projects.all')}
              </button>
              {(data.categories || []).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  className={`filter-chip ${category === option.id ? 'is-on' : ''}`}
                  onClick={() => setCategory(option.id)}
                  aria-pressed={category === option.id}
                >
                  {option[lang] || option.en}
                </button>
              ))}
            </div>

            <label className="sort">
              <span className="sort__label">{t('projects.sort')}</span>
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                {SORTS.map((value) => (
                  <option key={value} value={value}>
                    {t(`projects.sort.${value}`)}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p className="listing__count" aria-live="polite">
            {n(visible.length)} {visible.length === 1 ? t('projects.countOne') : t('projects.count')}
          </p>

          {visible.length ? (
            <div className="pgrid pgrid--listing">
              {visible.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  categoryLabel={categoryLabel(project.category)}
                  lang={lang}
                  n={n}
                  t={t}
                  path={path}
                />
              ))}
            </div>
          ) : (
            <p className="listing__empty">{t('projects.none')}</p>
          )}

          <p className="section__note">{t('projects.demoNote')}</p>
        </div>
      </section>
    </>
  );
}
