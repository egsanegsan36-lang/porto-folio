import { getDict, type Locale } from '@/lib/i18n';
import SectionHead from './SectionHead';
import Reveal from './Reveal';

export default function Skills({ locale }: { locale: Locale }) {
  const t = getDict(locale);

  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="shell">
        <SectionHead
          index="04"
          label={t.skills.label}
          title={t.skills.heading}
          lead={t.skills.lead}
          id="skills-title"
        />

        <div className="skills">
          {t.skills.groups.map((group, index) => (
            <Reveal className="skill-group" key={group.title} delay={index * 70}>
              <h3 className="skill-group__title">{group.title}</h3>
              <ul className="skill-group__list">
                {group.items.map((item) => (
                  <li className="skill" key={item.name}>
                    <span className="skill__name">{item.name}</span>
                    <span
                      className="level"
                      data-level={item.level}
                      role="img"
                      aria-label={t.skills.levels[item.level as keyof typeof t.skills.levels]}
                    >
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="skill__label">
                      {t.skills.levels[item.level as keyof typeof t.skills.levels]}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
