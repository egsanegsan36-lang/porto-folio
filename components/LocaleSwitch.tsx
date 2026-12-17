'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { alternateLocale, type Locale } from '@/lib/i18n';

/** Keeps the current page while flipping the language segment of the URL. */
export default function LocaleSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() || `/${locale}`;
  const target = alternateLocale(locale);
  const segments = pathname.split('/');
  segments[1] = target;
  const nextPath = segments.join('/') || `/${target}`;

  return (
    <Link
      href={nextPath}
      className="lang-btn"
      hrefLang={target}
      lang={target}
      aria-label={label}
      title={label}
    >
      {target === 'en' ? 'EN' : 'FA'}
    </Link>
  );
}
