import type { Metadata } from 'next';
import ProjectsShowcase from '@/components/ProjectsShowcase';
import { listProjects } from '@/lib/data';
import { getDict, isLocale } from '@/lib/i18n';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale);
  return {
    title: t.meta.projects.title,
    description: t.meta.projects.description,
    alternates: { canonical: `/${locale}/projects`, languages: { fa: '/fa/projects', en: '/en/projects' } },
  };
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const t = getDict(locale);
  const projects = listProjects();

  return (
    <>
      <header className="page-hero page-hero--work">
        <span className="page-hero__ghost" aria-hidden="true">
          {locale === 'fa' ? 'کارها' : 'WORK'}
        </span>
        <div className="shell page-hero__inner">
          <p className="eyebrow">
            <span className="eyebrow__index">03</span>
            <span>{t.projects.label}</span>
          </p>
          <h1 className="page-hero__title">{t.projects.heading}</h1>
          <p className="page-hero__lead">{t.projects.lead}</p>
        </div>
      </header>

      <section className="section section--flush">
        <div className="shell">
          <ProjectsShowcase locale={locale} projects={projects} />
        </div>
      </section>
    </>
  );
}
