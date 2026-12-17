import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { LOCALES, getDict, dirOf, isLocale } from '@/lib/i18n';
import '@/app/styles/base.css';
import '@/app/styles/sections.css';
import '@/app/styles/admin.css';

const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('er-theme');if(t!=='light'&&t!=='dark'){t='light';}document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','light');}})();`;

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#071a14' },
    { media: '(prefers-color-scheme: light)', color: '#f8f4ed' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDict(locale);

  const languages = { fa: '/fa', en: '/en' } as Record<string, string>;

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
    title: {
      default: t.meta.home.title,
      template: `%s | Ehsan Rahro`,
    },
    description: t.meta.home.description,
    applicationName: 'Ehsan Rahro',
    authors: [{ name: locale === 'fa' ? 'احسان راهرو' : 'Ehsan Rahro' }],
    keywords: [
      'Ehsan Rahro',
      'احسان راهرو',
      'web designer',
      'WordPress developer',
      'frontend',
      'portfolio',
      'طراح وب',
      'وردپرس',
    ],
    alternates: {
      canonical: `/${locale}`,
      languages,
    },
    openGraph: {
      type: 'website',
      siteName: 'Ehsan Rahro',
      title: t.meta.home.title,
      description: t.meta.home.description,
      locale: locale === 'fa' ? 'fa_IR' : 'en_US',
      alternateLocale: locale === 'fa' ? 'en_US' : 'fa_IR',
      images: ['/images/og-cover.svg'],
    },
    twitter: {
      card: 'summary_large_image',
      title: t.meta.home.title,
      description: t.meta.home.description,
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale} dir={dirOf(locale)} data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:ital,wght@0,300..900;1,300..900&family=Instrument+Serif:ital@0;1&family=Vazirmatn:wght@300..900&display=swap"
        />
      </head>
      <body className="theme-flash">{children}</body>
    </html>
  );
}
