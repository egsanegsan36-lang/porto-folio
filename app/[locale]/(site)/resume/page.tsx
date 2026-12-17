import type { Metadata } from 'next';
import Skills from '@/components/Skills';
import Process from '@/components/Process';
import ResumeSection from '@/components/ResumeSection';
import { getSettings, listExperiences } from '@/lib/data';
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
    title: t.meta.resume.title,
    description: t.meta.resume.description,
    alternates: { canonical: `/${locale}/resume`, languages: { fa: '/fa/resume', en: '/en/resume' } },
  };
}

export default async function ResumePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const t = getDict(locale);
  const settings = getSettings();

  return (
    <>
      <header className="page-hero">
        <span className="page-hero__ghost" aria-hidden="true">
          {locale === 'fa' ? 'رزومه' : 'CV'}
        </span>
        <div className="shell page-hero__inner">
          <p className="eyebrow">
            <span className="eyebrow__index">06</span>
            <span>{t.resume.label}</span>
          </p>
          <h1 className="page-hero__title">{t.resume.heading}</h1>
          <p className="page-hero__lead">{t.resume.lead}</p>
        </div>
      </header>

      <Skills locale={locale} />
      <Process locale={locale} />
      <ResumeSection
        locale={locale}
        education={listExperiences('education')}
        experience={listExperiences('experience')}
        cvUrl={settings.cv_url}
      />
    </>
  );
}
