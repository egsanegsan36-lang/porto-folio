import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

import { useI18n } from '../lib/i18n.jsx';
import { useContent } from '../lib/content.jsx';
import { useSeo } from '../lib/seo.js';
import { PageIntro, ResumeSection, SkillsSection } from '../components/sections.jsx';
import { ActionButton } from '../components/ui.jsx';
import { Printer } from '../components/Icons.jsx';

export default function Resume() {
  const { t, L, n } = useI18n();
  const { data } = useContent();
  const location = useLocation();

  useSeo({
    title: `${t('section.resume.title')} — ${L(data.profile?.name)}`,
    description: t('section.resume.lede'),
    path: 'resume'
  });

  useEffect(() => {
    if (location.hash !== '#print') return undefined;
    const timer = window.setTimeout(() => window.print(), 500);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <>
      <PageIntro
        eyebrow={t('section.resume.eyebrow')}
        title={t('resume.downloadTitle')}
        lede={t('section.resume.lede')}
      >
        <div className="pintro__actions">
          <ActionButton variant="primary" onClick={() => window.print()}>
            <Printer />
            {t('action.print')}
          </ActionButton>
          <span className="pintro__note">{t('resume.cvNote')}</span>
        </div>
      </PageIntro>

      <ResumeSection compact />
      <SkillsSection />

      <section className="section section--printfoot">
        <div className="shell">
          <p className="printfoot">
            {L(data.profile?.name)} — {L(data.profile?.role)}
            {data.profile?.email ? ` · ${data.profile.email}` : ''}
            {data.profile?.phone ? ` · ${n(data.profile.phone)}` : ''}
          </p>
        </div>
      </section>
    </>
  );
}
