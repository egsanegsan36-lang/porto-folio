import { getDict, formatNumber, type Locale } from '@/lib/i18n';
import SectionHead from './SectionHead';
import Reveal from './Reveal';

export default function Services({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="shell">
        <SectionHead
          index="07"
          label={t.services.label}
          title={t.services.heading}
          lead={t.services.lead}
          id="services-title"
        />

        <ul className="services">
          {t.services.items.map((item, index) => (
            <Reveal as="li" className="service" key={item.title} delay={index * 50}>
              <span className="service__num">{formatNumber(locale, String(index + 1).padStart(2, '0'))}</span>
              <div>
                <h3 className="service__title">{item.title}</h3>
                <p className="service__text">{item.text}</p>
              </div>
              <span className="service__arrow" aria-hidden="true">
                →
              </span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
