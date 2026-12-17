import type { Metadata } from 'next';
import About from '@/components/About';
import Journey from '@/components/Journey';
import { getSettings } from '@/lib/data';
import { getDict, bi, isLocale } from '@/lib/i18n';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale);
  return {
    title: t.meta.about.title,
    description: t.meta.about.description,
    alternates: { canonical: `/${locale}/about`, languages: { fa: '/fa/about', en: '/en/about' } },
  };
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const t = getDict(locale);
  const settings = getSettings();

  return (
    <>
      <header className="page-hero">
        <span className="page-hero__ghost" aria-hidden="true">
          {locale === 'fa' ? 'درباره' : 'ABOUT'}
        </span>
        <div className="shell page-hero__inner">
          <p className="eyebrow">
            <span className="eyebrow__index">01</span>
            <span>{t.about.label}</span>
          </p>
          <h1 className="page-hero__title">{t.about.heading}</h1>
          <p className="page-hero__lead">{t.about.lead}</p>
        </div>
      </header>

      <About
        locale={locale}
        portraitUrl={settings.portrait_url}
        leadOverride={bi(locale, settings.about_lead_fa, settings.about_lead_en) || null}
      />
      <Journey locale={locale} />
    </>
  );
}
