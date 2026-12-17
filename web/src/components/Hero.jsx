import { Link } from 'react-router-dom';

import { useI18n } from '../lib/i18n.jsx';
import { useContent } from '../lib/content.jsx';
import { Portrait } from './Portrait.jsx';
import { TechStrip } from './TechStrip.jsx';
import { ActionLink, Marquee, Pill } from './ui.jsx';
import { ArrowUpRight, Download, socialIcon } from './Icons.jsx';

const STACK = [
  'HTML',
  'CSS',
  'JavaScript',
  'Python',
  'WordPress',
  'Elementor',
  'Figma',
  'AI & Prompt Engineering',
  'Responsive Design',
  'UI/UX'
];

export function Hero() {
  const { t, L, n, path, lang } = useI18n();
  const { data } = useContent();
  const profile = data.profile || {};

  const fullName = L(profile.name) || 'Ehsan Rahro';
  const [first, ...remainder] = fullName.trim().split(/\s+/);
  const last = remainder.join(' ');
  const socials = profile.socials || [];

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__beam" />
        <span className="hero__floor" />
        <span className="hero__vignette" />
      </div>

      <span className="hero__watermark" aria-hidden="true" lang={lang === 'fa' ? 'en' : undefined}>
        PORTFOLIO
      </span>

      <div className="shell hero__inner">
        <div className="hero__kicker">
          <Pill tone="accent">{L(profile.status) || t('about.statusLabel')}</Pill>
          <span className="hero__index">{t('hero.index')}</span>
        </div>

        <p className="hero__hello">{L(profile.headline)}</p>

        <h1 id="hero-title" className="hero__name">
          <span className="hero__line">{first}</span>
          {last ? <span className="hero__line hero__line--accent">{last}</span> : null}
        </h1>

        <div className="hero__stage">
          <Portrait src={profile.portrait}>
            <span className="hero__chip hero__chip--since">
              <span className="hero__chip-dot" aria-hidden="true" />
              {L(profile.since) || t('hero.since')}
            </span>
            {profile.age ? (
              <span className="hero__chip hero__chip--age">
                {n(profile.age)} <small>{t('about.age')}</small>
              </span>
            ) : null}
          </Portrait>
        </div>

        <div className="hero__copy">
          <p className="hero__role">{L(profile.role)}</p>
          <p className="hero__lede">{L(profile.supporting)}</p>
        </div>

        <div className="hero__actions">
          <ActionLink to={path('projects')} variant="primary">
            {t('action.explore')}
            <ArrowUpRight />
          </ActionLink>
          <ActionLink to={path('resume')} variant="ghost">
            {t('action.cv')}
            <Download />
          </ActionLink>
        </div>

        <TechStrip />

        <div className="hero__meta">
          <ul className="hero__socials" aria-label={t('contact.social')}>
            {socials.map((social) => {
              const Icon = socialIcon(social.id);
              return (
                <li key={social.id}>
                  <a
                    href={social.url}
                    target={social.url.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer noopener"
                    aria-label={social.label}
                  >
                    <Icon />
                  </a>
                </li>
              );
            })}
          </ul>
          <Link className="hero__scroll" to={path('about')}>
            <span className="hero__scroll-line" aria-hidden="true" />
            {L(profile.brandStatement)}
          </Link>
        </div>
      </div>

      <Marquee items={STACK} />
    </section>
  );
}
