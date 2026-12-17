'use client';

import { useMemo, useState } from 'react';
import { getDict, bi, formatNumber, type Locale } from '@/lib/i18n';
import { CATEGORIES } from '@/lib/site';
import type { Project } from '@/lib/data';
import ProjectCard from './ProjectCard';

type SortKey = 'newest' | 'oldest' | 'az';

export default function ProjectsShowcase({
  locale,
  projects,
  showFilters = true,
  limit,
}: {
  locale: Locale;
  projects: Project[];
  showFilters?: boolean;
  limit?: number;
}) {
  const t = getDict(locale);
  const [category, setCategory] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortKey>('newest');
  const [featuredOnly, setFeaturedOnly] = useState(false);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();

    let list = projects.filter((project) => {
      if (category !== 'all' && project.category !== category) return false;
      if (featuredOnly && !project.featured) return false;
      if (!needle) return true;
      const haystack = [
        project.title_fa,
        project.title_en,
        project.summary_fa,
        project.summary_en,
        project.tech,
        project.year,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle);
    });

    list = [...list].sort((a, b) => {
      if (sort === 'az') {
        return bi(locale, a.title_fa, a.title_en).localeCompare(
          bi(locale, b.title_fa, b.title_en),
          locale === 'fa' ? 'fa' : 'en',
        );
      }
      const yearA = Number(a.year) || 0;
      const yearB = Number(b.year) || 0;
      if (yearA !== yearB) return sort === 'newest' ? yearB - yearA : yearA - yearB;
      return sort === 'newest' ? a.sort_order - b.sort_order : b.sort_order - a.sort_order;
    });

    return typeof limit === 'number' ? list.slice(0, limit) : list;
  }, [projects, category, query, sort, featuredOnly, locale, limit]);

  return (
    <div>
      {showFilters ? (
        <div className="filters">
          <div className="filters__cats" role="group" aria-label={t.projects.filter}>
            <button
              type="button"
              className="filter-btn"
              aria-pressed={category === 'all'}
              onClick={() => setCategory('all')}
            >
              {t.projects.all}
            </button>
            {CATEGORIES.map((item) => (
              <button
                type="button"
                key={item.key}
                className="filter-btn"
                aria-pressed={category === item.key}
                onClick={() => setCategory(item.key)}
              >
                {item[locale]}
              </button>
            ))}
            <button
              type="button"
              className="filter-btn"
              aria-pressed={featuredOnly}
              onClick={() => setFeaturedOnly((value) => !value)}
            >
              ★ {t.projects.featuredOnly}
            </button>
          </div>

          <div className="filters__tools">
            <label className="sr-only" htmlFor="project-search">
              {t.projects.search}
            </label>
            <input
              id="project-search"
              className="field-inline"
              type="search"
              placeholder={t.projects.search}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <label className="sr-only" htmlFor="project-sort">
              {t.projects.sort}
            </label>
            <select
              id="project-sort"
              className="field-inline"
              value={sort}
              onChange={(event) => setSort(event.target.value as SortKey)}
            >
              <option value="newest">{t.projects.sortNewest}</option>
              <option value="oldest">{t.projects.sortOldest}</option>
              <option value="az">{t.projects.sortAz}</option>
            </select>
            <span className="filters__count">
              {formatNumber(locale, visible.length)} {t.projects.count}
            </span>
          </div>
        </div>
      ) : null}

      {visible.length ? (
        <div className="projects-grid">
          {visible.map((project, index) => (
            <ProjectCard key={project.id} project={project} locale={locale} index={index} />
          ))}
        </div>
      ) : (
        <div className="projects__empty">
          <p>{query ? t.projects.searchEmpty : t.projects.empty}</p>
          <p className="muted" style={{ fontSize: '0.85rem' }}>
            {t.projects.emptyHint}
          </p>
        </div>
      )}
    </div>
  );
}
