import { getDict, bi, type Locale } from '@/lib/i18n';
import SectionHead from './SectionHead';
import Reveal from './Reveal';
import type { Experience } from '@/lib/data';

export default function ResumeSection({
  locale,
  education,
  experience,
  cvUrl,
}: {
  locale: Locale;
  education: Experience[];
  experience: Experience[];
  cvUrl?: string | null;
}) {
  const t = getDict(locale);

  const renderEntries = (entries: Experience[]) => (
    <ol className="resume__list">
      {entries.map((entry, index) => {
        const period = [entry.start_label, entry.end_label || t.resume.present]
          .filter(Boolean)
          .join(' — ');
        return (
          <Reveal as="li" className="entry" key={entry.id} delay={index * 60}>
            {period ? <p className="entry__period">{period}</p> : null}
            <h4 className="entry__title">{bi(locale, entry.title_fa, entry.title_en)}</h4>
            {bi(locale, entry.org_fa, entry.org_en) ? (
              <p className="entry__org">{bi(locale, entry.org_fa, entry.org_en)}</p>
            ) : null}
            {bi(locale, entry.desc_fa, entry.desc_en) ? (
              <p className="entry__desc">{bi(locale, entry.desc_fa, entry.desc_en)}</p>
            ) : null}
          </Reveal>
        );
      })}
    </ol>
  );

  return (
    <section className="section" id="resume" aria-labelledby="resume-title">
      <div className="shell">
        <SectionHead
          index="06"
          label={t.resume.label}
          title={t.resume.heading}
          lead={t.resume.lead}
          id="resume-title"
        />

        <div className="resume">
          <div>
            <h3 className="resume__heading">{t.resume.education}</h3>
            {education.length ? (
              renderEntries(education)
            ) : (
              <p className="resume__empty">{t.resume.emptyExperience}</p>
            )}
          </div>

          <div>
            <h3 className="resume__heading">{t.resume.experience}</h3>
            {experience.length ? (
              renderEntries(experience)
            ) : (
              <p className="resume__empty">{t.resume.emptyExperience}</p>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', marginBlockStart: '2rem' }}>
          <a className="btn btn--outline" href={cvUrl || `/api/cv?locale=${locale}`} download>
            {t.resume.downloadCv}
          </a>
          {!cvUrl ? <span className="muted" style={{ fontSize: '0.8rem' }}>{t.resume.cvNote}</span> : null}
        </div>
      </div>
    </section>
  );
}
