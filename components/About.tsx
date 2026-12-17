import { getDict, formatNumber, type Locale } from '@/lib/i18n';
import SectionHead from './SectionHead';
import Reveal from './Reveal';
import Portrait from './Portrait';

export default function About({
  locale,
  portraitUrl,
  leadOverride,
}: {
  locale: Locale;
  portraitUrl?: string | null;
  leadOverride?: string | null;
}) {
  const t = getDict(locale);

  return (
    <section className="section section--flush" id="about" aria-labelledby="about-title">
      <div className="shell">
        <SectionHead
          index="01"
          label={t.about.label}
          title={t.about.heading}
          lead={t.about.lead}
          id="about-title"
        />

        <div className="about__grid">
          <Reveal className="about__portrait">
            <Portrait src={portraitUrl} alt={t.about.portraitAlt} hint={t.hero.portraitHint} />
            <span className="about__portrait-caption">
              {locale === 'fa' ? 'احسان راهرو — ۲۱ ساله' : 'Ehsan Rahro — 21'}
            </span>
          </Reveal>

          <Reveal delay={120} className="about__body">
            {leadOverride ? <p className="about__lead">{leadOverride}</p> : null}
            {t.about.paragraphs.map((paragraph, index) => (
              <p key={index} className={index === 0 && !leadOverride ? 'about__lead' : undefined}>
                {paragraph}
              </p>
            ))}

            <div className="about__stats">
              {t.about.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="about__stat-value">{formatNumber(locale, stat.value)}</p>
                  <p className="about__stat-label">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="about__focus">
              <p className="about__focus-title">{t.about.focusTitle}</p>
              <ul className="about__focus-list">
                {t.about.focus.map((item) => (
                  <li className="chip" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
