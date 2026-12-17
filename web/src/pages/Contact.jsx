import { useI18n } from '../lib/i18n.jsx';
import { useContent } from '../lib/content.jsx';
import { useSeo } from '../lib/seo.js';
import { ContactSection, PageIntro } from '../components/sections.jsx';

export default function Contact() {
  const { t, L } = useI18n();
  const { data } = useContent();

  useSeo({
    title: `${t('section.contact.eyebrow')} — ${L(data.profile?.name)}`,
    description: t('section.contact.lede'),
    path: 'contact'
  });

  return (
    <>
      <PageIntro
        eyebrow={t('section.contact.eyebrow')}
        title={t('section.contact.title')}
        lede={t('section.contact.lede')}
      />
      <ContactSection hideHead />
    </>
  );
}
