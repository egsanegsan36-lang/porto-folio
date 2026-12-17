import Link from 'next/link';
import { getDict, formatNumber, type Locale } from '@/lib/i18n';
import { href } from '@/lib/site';
import BackToTop from './BackToTop';

type Settings = {
  contact_email?: string;
  instagram_url?: string;
  github_url?: string;
  linkedin_url?: string;
  telegram_url?: string;
};

const NAV = [
  { path: '', key: 'home' as const },
  { path: '/about', key: 'about' as const },
  { path: '/projects', key: 'projects' as const },
  { path: '/resume', key: 'resume' as const },
  { path: '/contact', key: 'contact' as const },
];

export default function Footer({ locale, settings }: { locale: Locale; settings: Settings }) {
  const t = getDict(locale);
  const year = new Date().getFullYear();
  const email = settings.contact_email || 'ehssnlahory@gmail.com';

  const socials = [
    { label: t.contact.instagram, url: settings.instagram_url || '' },
    { label: t.contact.github, url: settings.github_url || '' },
    { label: t.contact.linkedin, url: settings.linkedin_url || '' },
    { label: t.contact.phoneLabel, url: settings.telegram_url || '' },
  ].filter((item) => item.url);

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer__top">
          <div>
            <p className="footer__wordmark">{locale === 'fa' ? 'احسان راهرو' : 'EHSAN RAHRO'}</p>
            <p className="footer__tagline">{t.footer.tagline}</p>
          </div>

          <div>
            <p className="footer__title">{t.footer.navTitle}</p>
            <ul className="footer__links">
              {NAV.map((item) => (
                <li key={item.key}>
                  <Link href={href(locale, item.path)}>{t.nav[item.key]}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer__title">{t.footer.socialTitle}</p>
            <ul className="footer__links">
              {socials.map((item) => (
                <li key={item.label}>
                  <a href={item.url} target="_blank" rel="noreferrer">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="footer__title">{t.footer.emailTitle}</p>
            <ul className="footer__links">
              <li>
                <a href={`mailto:${email}`} dir="ltr">
                  {email}
                </a>
              </li>
              <li>
                <Link href={href(locale, '/admin')}>{t.footer.studio}</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {formatNumber(locale, year)} Ehsan Rahro — {t.footer.rights}
          </span>
          <span>{t.footer.built}</span>
          <BackToTop label={t.ui.backToTop} />
        </div>
      </div>
    </footer>
  );
}
