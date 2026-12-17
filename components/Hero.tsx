import Link from 'next/link';
import { getDict, formatNumber, type Locale } from '@/lib/i18n';
import { href, SITE } from '@/lib/site';
import Portrait from './Portrait';

export default function Hero({
  locale,
  portraitUrl,
  cvUrl,
}: {
  locale: Locale;
  portraitUrl?: string | null;
  cvUrl?: string | null;
}) {
  const t = getDict(locale);
  const years = SITE.age - SITE.sinceAge;
  const cvHref = cvUrl || `/api/cv?locale=${locale}`;

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__ghost" aria-hidden="true">
        {locale === 'fa' ? t.hero.ghostFa : t.hero.ghost}
      </div>

      <div className="shell hero__inner">
        <div className="hero__content">
          <p className="hero__greeting">{t.hero.greeting}</p>

          <h1 className="hero__name" id="hero-title">
            {t.hero.name.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>

          <p className="hero__role">{t.hero.role}</p>
          <p className="hero__lead">{t.hero.lead}</p>

          <div className="hero__actions">
            <Link href={href(locale, '/projects')} className="btn btn--solid">
              {t.hero.explore}
              <span className="arrow" aria-hidden="true">
                →
              </span>
            </Link>
            <a href={cvHref} className="btn btn--outline" download>
              {t.hero.cv}
            </a>
          </div>

          <ul className="hero__socials">
            <li>
              <a href={SITE.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href={SITE.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={SITE.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`}>Email</a>
            </li>
          </ul>
        </div>

        <div className="hero__stage">
          <div className="hero__portrait">
            <Portrait
              src={portraitUrl}
              alt={t.hero.portraitAlt}
              hint={t.hero.portraitHint}
              priority
            />
          </div>
          <span className="hero__frame-line" aria-hidden="true" />
          <p className="hero__aside">{t.hero.aside}</p>
        </div>
      </div>

      <div className="shell hero__bar">
        <span className="pill">
          <span className="dot" aria-hidden="true" />
          {t.hero.status}
        </span>
        <span className="hero__since">
          <strong>{formatNumber(locale, years)}</strong>
          <span>{t.hero.sinceLabel}</span>
          <span className="muted">· {t.hero.since}</span>
        </span>
        <span className="hero__scroll" aria-hidden="true">
          {t.hero.scroll}
        </span>
      </div>
    </section>
  );
}
