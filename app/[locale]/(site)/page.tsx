import Link from 'next/link';
import type { Metadata } from 'next';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Journey from '@/components/Journey';
import Skills from '@/components/Skills';
import Process from '@/components/Process';
import ResumeSection from '@/components/ResumeSection';
import Services from '@/components/Services';
import Testimonials from '@/components/Testimonials';
import ContactSection from '@/components/ContactSection';
import ProjectsShowcase from '@/components/ProjectsShowcase';
import SectionHead from '@/components/SectionHead';
import { listExperiences, listProjects, listTestimonials, getSettings } from '@/lib/data';
import { getDict, bi, isLocale } from '@/lib/i18n';
import { href, SITE } from '@/lib/site';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale);
  return {
    title: t.meta.home.title,
    description: t.meta.home.description,
    alternates: { canonical: `/${locale}`, languages: { fa: '/fa', en: '/en' } },
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;

  const t = getDict(locale);
  const settings = getSettings();
  const projects = listProjects();
  const testimonials = listTestimonials(true);
  const education = listExperiences('education');
  const experience = listExperiences('experience');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: locale === 'fa' ? 'احسان راهرو' : 'Ehsan Rahro',
    alternateName: locale === 'fa' ? 'Ehsan Rahro' : 'احسان راهرو',
    jobTitle: t.hero.role,
    email: `mailto:${settings.contact_email || SITE.email}`,
    url: `/${locale}`,
    sameAs: [SITE.instagram, SITE.github, SITE.linkedin].filter(Boolean),
    knowsAbout: t.about.focus,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Hero locale={locale} portraitUrl={settings.portrait_url} cvUrl={settings.cv_url} />

      <About
        locale={locale}
        portraitUrl={settings.portrait_url}
        leadOverride={bi(locale, settings.about_lead_fa, settings.about_lead_en) || null}
      />

      <Journey locale={locale} />

      <section className="section" id="projects" aria-labelledby="projects-title">
        <div className="shell">
          <SectionHead
            index="03"
            label={t.projects.label}
            title={t.projects.heading}
            lead={t.projects.lead}
            id="projects-title"
          />
          <ProjectsShowcase locale={locale} projects={projects} limit={6} />
          <div className="projects__note">{t.projects.demoNote}: {t.projects.lead}</div>
          <div style={{ marginBlockStart: '2rem' }}>
            <Link href={href(locale, '/projects')} className="btn btn--outline">
              {t.ui.viewAll}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <Skills locale={locale} />
      <Process locale={locale} />
      <ResumeSection
        locale={locale}
        education={education}
        experience={experience}
        cvUrl={settings.cv_url}
      />
      <Services locale={locale} />
      <Testimonials locale={locale} items={testimonials} />
      <ContactSection locale={locale} settings={settings} />
    </>
  );
}
