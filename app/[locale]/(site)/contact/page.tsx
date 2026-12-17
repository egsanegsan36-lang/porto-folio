import type { Metadata } from 'next';
import ContactSection from '@/components/ContactSection';
import { getSettings } from '@/lib/data';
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
    title: t.meta.contact.title,
    description: t.meta.contact.description,
    alternates: { canonical: `/${locale}/contact`, languages: { fa: '/fa/contact', en: '/en/contact' } },
  };
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const t = getDict(locale);

  return (
    <>
      <header className="page-hero">
        <span className="page-hero__ghost" aria-hidden="true">
          {locale === 'fa' ? 'تماس' : 'CONTACT'}
        </span>
        <div className="shell page-hero__inner">
          <p className="eyebrow">
            <span className="eyebrow__index">09</span>
            <span>{t.contact.label}</span>
          </p>
          <h1 className="page-hero__title">{t.contact.heading}</h1>
          <p className="page-hero__lead">{t.contact.lead}</p>
        </div>
      </header>

      <ContactSection locale={locale} settings={getSettings()} />
    </>
  );
}
