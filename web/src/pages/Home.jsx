import { useI18n } from '../lib/i18n.jsx';
import { useContent } from '../lib/content.jsx';
import { useSeo } from '../lib/seo.js';
import { Hero } from '../components/Hero.jsx';
import {
  AboutSection,
  ContactSection,
  JourneySection,
  ProcessSection,
  ProjectStrip,
  ResumeSection,
  ServicesSection,
  SkillsSection,
  TestimonialsSection
} from '../components/sections.jsx';
import { pickOption } from '../components/ui.jsx';

export default function Home() {
  const { L, lang } = useI18n();
  const { data } = useContent();
  const profile = data.profile || {};

  useSeo({
    title: `${L(profile.name)} — ${L(profile.role)}`,
    description: L(profile.supporting),
    path: '',
    image: profile.portrait
  });

  const projects = [...(data.projects || [])]
    .sort((a, b) => {
      const featured = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      if (featured) return featured;
      return String(b.year || '').localeCompare(String(a.year || ''));
    })
    .slice(0, 3);

  const categoryLabel = (id) => pickOption(data.categories, id, lang);

  return (
    <>
      <Hero />

      <section className="band" aria-label={L(profile.brandStatement)}>
        <div className="shell">
          <p className="band__text" data-reveal>
            {L(profile.brandStatement)}
            <span className="band__dot" aria-hidden="true">
              .
            </span>
          </p>
        </div>
      </section>

      <AboutSection showLink />
      <JourneySection />
      <ProjectStrip projects={projects} categoryLabel={categoryLabel} />
      <SkillsSection />
      <ProcessSection />
      <ResumeSection />
      <ServicesSection />
      <TestimonialsSection />
      <ContactSection compact />
    </>
  );
}
