export const SITE = {
  nameEn: 'Ehsan Rahro',
  nameFa: 'احسان راهرو',
  wordmarkFirst: 'EHsan',
  wordmarkLast: 'RAHRO',
  email: 'ehssnlahory@gmail.com',
  phone: '09999492013',
  phoneHref: 'tel:+989999492013',
  telegram: 'https://t.me/+989999492013',
  instagram: 'https://www.instagram.com/ehsan_lahory/',
  github: 'https://github.com/egsanegsan36-lang/',
  linkedin: 'https://www.linkedin.com/in/ehsan-rahro-591892456/',
  age: 21,
  sinceAge: 12,
};

export type CategoryKey =
  | 'web-design'
  | 'frontend'
  | 'wordpress'
  | 'ui-ux'
  | 'ai'
  | 'python'
  | 'experiments';

export const CATEGORIES: { key: CategoryKey; fa: string; en: string }[] = [
  { key: 'web-design', fa: 'طراحی وب', en: 'Web Design' },
  { key: 'frontend', fa: 'توسعه فرانت‌اند', en: 'Frontend Development' },
  { key: 'wordpress', fa: 'وردپرس', en: 'WordPress' },
  { key: 'ui-ux', fa: 'طراحی رابط و تجربه کاربری', en: 'UI/UX Design' },
  { key: 'ai', fa: 'هوش مصنوعی', en: 'Artificial Intelligence' },
  { key: 'python', fa: 'پایتون', en: 'Python' },
  { key: 'experiments', fa: 'آزمایش‌های شخصی', en: 'Personal Experiments' },
];

export type StatusKey = 'concept' | 'in-progress' | 'completed';

export const STATUSES: { key: StatusKey; fa: string; en: string }[] = [
  { key: 'concept', fa: 'مفهوم', en: 'Concept' },
  { key: 'in-progress', fa: 'در حال ساخت', en: 'In progress' },
  { key: 'completed', fa: 'تکمیل‌شده', en: 'Completed' },
];

export function categoryLabel(key: string, locale: 'fa' | 'en'): string {
  const found = CATEGORIES.find((c) => c.key === key);
  return found ? found[locale] : key;
}

export function statusLabel(key: string, locale: 'fa' | 'en'): string {
  const found = STATUSES.find((s) => s.key === key);
  return found ? found[locale] : key;
}

/** Locale-aware href builder — every internal link keeps the language. */
export function href(locale: 'fa' | 'en', path = '/'): string {
  if (path === '/') return `/${locale}`;
  return `/${locale}${path.startsWith('/') ? path : `/${path}`}`;
}

export function absoluteUrl(path: string): string {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/$/, '');
  return base ? `${base}${path}` : path;
}
