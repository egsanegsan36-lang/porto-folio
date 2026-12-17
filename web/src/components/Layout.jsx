import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import { Header } from './Header.jsx';
import { Footer } from './Footer.jsx';
import { useI18n } from '../lib/i18n.jsx';
import { useContent } from '../lib/content.jsx';
import { useScrollReveal } from '../lib/useReveal.js';
import { ActionButton } from './ui.jsx';

function Loader({ label }) {
  return (
    <div className="boot" role="status" aria-live="polite">
      <span className="boot__mark" aria-hidden="true">
        ER
      </span>
      <span className="boot__bar" aria-hidden="true">
        <i />
      </span>
      <span className="boot__label">{label}</span>
    </div>
  );
}

function ErrorState({ title, hint, retry, retryLabel }) {
  return (
    <div className="boot boot--error" role="alert">
      <span className="boot__mark" aria-hidden="true">
        !
      </span>
      <h1 className="boot__title">{title}</h1>
      <p className="boot__label">{hint}</p>
      <ActionButton variant="primary" onClick={retry}>
        {retryLabel}
      </ActionButton>
    </div>
  );
}

export default function Layout() {
  const { t } = useI18n();
  const { data, status, error, reload } = useContent();
  const { pathname, hash } = useLocation();

  useScrollReveal(`${pathname}${hash}${status}`);

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return (
    <>
      <a className="skip-link" href="#main">
        {t('action.skip')}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        {status === 'error' ? (
          <ErrorState
            title={t('common.error')}
            hint={t('common.errorHint')}
            retry={reload}
            retryLabel={t('action.retry')}
          />
        ) : data ? (
          <Outlet />
        ) : (
          <Loader label={t('common.loading')} />
        )}
      </main>
      <Footer />
    </>
  );
}
