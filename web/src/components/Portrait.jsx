import { useI18n } from '../lib/i18n.jsx';

/**
 * The portrait frame. When no photograph has been uploaded through the admin
 * panel it renders an art-directed monogram plate rather than a stock photo —
 * the owner's real portrait replaces it with a single upload.
 */
export function Portrait({ src, className = '', variant = 'hero', children }) {
  const { t, lang } = useI18n();
  const alt = t('hero.portraitAlt');

  return (
    <div className={`portrait portrait--${variant} ${className}`}>
      {src ? (
        <img className="portrait__img" src={src} alt={alt} loading="eager" decoding="async" />
      ) : (
        <div className="portrait__plate" role="img" aria-label={alt}>
          <span className="portrait__glow" aria-hidden="true" />
          <span className="portrait__grid" aria-hidden="true" />
          <span className="portrait__mono" aria-hidden="true">
            ER
          </span>
          <span className="portrait__caption" aria-hidden="true">
            {lang === 'fa' ? 'پرتره — ۱۴۰۴' : 'Portrait — 2026'}
          </span>
          <span className="portrait__corners" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>
      )}
      <span className="portrait__rim" aria-hidden="true" />
      {children}
    </div>
  );
}
