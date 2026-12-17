import { getDict, formatNumber, type Locale } from '@/lib/i18n';
import SectionHead from './SectionHead';
import Reveal from './Reveal';

export default function Process({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section className="section" id="process" aria-labelledby="process-title">
      <div className="shell">
        <SectionHead
          index="05"
          label={t.process.label}
          title={t.process.heading}
          lead={t.process.lead}
          id="process-title"
        />

        <ol className="process">
          {t.process.steps.map((step, index) => (
            <Reveal as="li" className="process__item" key={step.title} delay={index * 60}>
              <span className="process__num" aria-hidden="true">
                {formatNumber(locale, String(index + 1).padStart(2, '0'))}
              </span>
              <div>
                <h3 className="process__title">{step.title}</h3>
                <p className="process__text">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
