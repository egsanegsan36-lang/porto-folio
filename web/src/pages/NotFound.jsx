import { useI18n } from '../lib/i18n.jsx';
import { useSeo } from '../lib/seo.js';
import { ArrowLink } from '../components/ui.jsx';

export default function NotFound() {
  const { t, path } = useI18n();
  useSeo({ title: t('common.notFound'), description: t('common.notFoundHint'), path: '404' });

  return (
    <section className="section section--notfound">
      <div className="shell empty">
        <span className="empty__code" aria-hidden="true">
          404
        </span>
        <h1>{t('common.notFound')}</h1>
        <p>{t('common.notFoundHint')}</p>
        <ArrowLink to={path()}>{t('nav.home')}</ArrowLink>
      </div>
    </section>
  );
}
