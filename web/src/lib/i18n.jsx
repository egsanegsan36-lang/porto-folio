import { createContext, useContext, useEffect, useMemo } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { strings } from './strings.js';

const I18nContext = createContext(null);
export const LANGS = ['fa', 'en'];
const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

/** Locale-aware helpers shared by every page. */
export function I18nProvider({ children }) {
  const { lang: routeLang } = useParams();
  const lang = LANGS.includes(routeLang) ? routeLang : 'fa';
  const dir = lang === 'fa' ? 'rtl' : 'ltr';
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem('er-lang', lang);
    } catch {
      /* storage may be blocked */
    }
  }, [lang, dir]);

  const value = useMemo(() => {
    const t = (key) => strings[lang]?.[key] ?? strings.en[key] ?? key;

    /** Bilingual content object → the active language. */
    const L = (value) => {
      if (value == null) return '';
      if (typeof value === 'string' || typeof value === 'number') return String(value);
      return value[lang] || value.en || value.fa || '';
    };

    /** Bilingual paragraph array → array of strings. */
    const lines = (value) => {
      if (!value) return [];
      if (Array.isArray(value)) return value;
      const picked = value[lang] || value.en || value.fa || [];
      return Array.isArray(picked) ? picked : [picked];
    };

    /** Latin digits → Persian digits when the interface is Persian. */
    const n = (value) => {
      const text = String(value ?? '');
      return lang === 'fa' ? text.replace(/[0-9]/g, (d) => PERSIAN_DIGITS[Number(d)]) : text;
    };

    const path = (to = '') => {
      const clean = String(to).replace(/^\/+/, '');
      return clean ? `/${lang}/${clean}` : `/${lang}`;
    };

    const switchTo = (next) => {
      const rest = location.pathname.replace(/^\/(fa|en)(?=\/|$)/, '');
      navigate(`/${next}${rest}${location.search}${location.hash}`, { replace: true });
    };

    return { lang, dir, isRTL: dir === 'rtl', t, L, lines, n, path, switchTo };
  }, [lang, dir, location, navigate]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
