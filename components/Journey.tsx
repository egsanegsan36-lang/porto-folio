import { getDict, formatNumber, type Locale } from '@/lib/i18n';
import SectionHead from './SectionHead';
import Reveal from './Reveal';

export default function Journey({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section className="section" id="journey" aria-labelledby="journey-title">
      <div className="shell">
        <SectionHead
          index="02"
          label={t.journey.label}
          title={t.journey.heading}
          lead={t.journey.lead}
          id="journey-title"
        />

        <div className="journey">
          <div className="journey__sticky">
            <p className="journey__big" aria-hidden="true">
              {formatNumber(locale, '12')}
            </p>
            <p className="muted" style={{ maxWidth: '22ch' }}>
              {t.hero.since} — {t.hero.sinceLabel}
            </p>
          </div>

          <ol className="journey__list">
            {t.journey.items.map((item, index) => (
              <Reveal as="li" className="journey__item" key={item.title} delay={index * 60}>
                <span className="journey__label">{item.label}</span>
                <h3 className="journey__title">{item.title}</h3>
                <p className="journey__text">{item.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
