import { useI18n } from '../lib/i18n.jsx';
import { useContent } from '../lib/content.jsx';
import { useSeo } from '../lib/seo.js';
import {
  AboutSection,
  ContactSection,
  JourneySection,
  PageIntro,
  ServicesSection,
  SkillsSection
} from '../components/sections.jsx';

export default function About() {
  const { t, L } = useI18n();
  const { data } = useContent();

  useSeo({
    title: `${t('section.about.title')} — ${L(data.profile?.name)}`,
    description: t('section.about.lede'),
    path: 'about',
    image: data.profile?.portrait
  });

  return (
    <>
      <PageIntro
        eyebrow={t('section.about.eyebrow')}
        title={t('section.about.title')}
        lede={t('section.about.lede')}
      />
      <AboutSection hideHead />
      <JourneySection />
      <SkillsSection />
      <ServicesSection />
      <ContactSection compact />
    </>
  );
}
