import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { getSettings } from '@/lib/data';
import { getDict, isLocale } from '@/lib/i18n';

export default async function SiteLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDict(locale);
  const settings = getSettings();

  return (
    <>
      <a className="skip-link" href="#main">
        {t.ui.skip}
      </a>
      <Header locale={locale} />
      <main id="main">{children}</main>
      <Footer locale={locale} settings={settings} />
    </>
  );
}
