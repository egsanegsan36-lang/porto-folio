import { Link } from 'react-router-dom';
import { useI18n } from '../lib/i18n.jsx';
import { useContent } from '../lib/content.jsx';
import { ArrowUp, socialIcon } from './Icons.jsx';

const LINKS = [
  { key: 'nav.home', to: '' },
  { key: 'nav.about', to: 'about' },
  { key: 'nav.projects', to: 'projects' },
  { key: 'nav.resume', to: 'resume' },
  { key: 'nav.contact', to: 'contact' }
];

export function Footer() {
  const { t, path, lang, L, n } = useI18n();
  const { data } = useContent();
  const profile = data?.profile || {};
  const socials = profile.socials || [];
  const year = new Date().getFullYear();

  const toTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__top">
          <div className="footer__brand">
            <p className="footer__wordmark" dir="ltr" lang="en" aria-hidden="true">
              EHSAN<span>RAHRO</span>
            </p>
            <p className="footer__tagline">{L(profile.brandStatement) || t('footer.tagline')}</p>
          </div>

          <nav className="footer__col" aria-label={t('footer.nav')}>
            <h2 className="footer__heading">{t('footer.nav')}</h2>
            <ul>
              {LINKS.map((link) => (
                <li key={link.key}>
                  <Link to={path(link.to)}>{t(link.key)}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h2 className="footer__heading">{t('contact.direct')}</h2>
            <ul>
              {profile.email ? (
                <li>
                  <a href={`mailto:${profile.email}`} dir="ltr">
                    {profile.email}
                  </a>
                </li>
              ) : null}
              {profile.phone ? (
                <li>
                  <a href={`tel:+98${String(profile.phone).replace(/^0/, '')}`} dir="ltr">
                    {n(profile.phone)}
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          <div className="footer__col">
            <h2 className="footer__heading">{t('footer.social')}</h2>
            <ul className="footer__socials">
              {socials.map((social) => {
                const Icon = socialIcon(social.id);
                return (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target={social.url.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer noopener"
                    >
                      <Icon />
                      <span>{social.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {n(year)} EHSAN RAHRO — <span>{t('footer.rights')}</span>
          </p>
          <p className="footer__built">{t('footer.built')}</p>
          <div className="footer__end">
            <Link to={path('admin')} className="footer__admin">
              {t('footer.admin')}
            </Link>
            <button type="button" className="footer__top-btn" onClick={toTop}>
              {t('action.backToTop')}
              <ArrowUp />
            </button>
          </div>
        </div>
      </div>
      <span className="footer__watermark" aria-hidden="true" lang={lang === 'fa' ? 'en' : undefined}>
        RAHRO
      </span>
    </footer>
  );
}
