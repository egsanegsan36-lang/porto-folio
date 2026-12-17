'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { getDict, type Locale } from '@/lib/i18n';
import { href } from '@/lib/site';
import ThemeToggle from './ThemeToggle';
import LocaleSwitch from './LocaleSwitch';

const NAV = [
  { path: '', key: 'home' as const },
  { path: '/about', key: 'about' as const },
  { path: '/projects', key: 'projects' as const },
  { path: '/resume', key: 'resume' as const },
  { path: '/contact', key: 'contact' as const },
];

export default function Header({ locale }: { locale: Locale }) {
  const t = getDict(locale);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('is-locked', open);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.classList.remove('is-locked');
    };
  }, [open]);

  const isActive = (path: string) => {
    const target = href(locale, path);
    return path === '' ? pathname === target : pathname.startsWith(target);
  };

  return (
    <>
      <header className="site-header">
        <div className="shell site-header__inner">
          <Link href={href(locale)} className="brand" aria-label={`${t.nav.home} — Ehsan Rahro`}>
            <span className="brand__first">EHsan</span>
            <span className="brand__last">RAHRO</span>
          </Link>

          <nav className="nav" aria-label={t.nav.home}>
            <ul className="nav__list">
              {NAV.map((item) => (
                <li key={item.key}>
                  <Link
                    href={href(locale, item.path)}
                    className="nav__link"
                    aria-current={isActive(item.path) ? 'page' : undefined}
                  >
                    {t.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header-actions">
            <LocaleSwitch locale={locale} label={t.ui.language} />
            <ThemeToggle label={t.ui.theme} />
            <Link href={href(locale, '/contact')} className="btn btn--outline header-cta">
              {t.nav.contact}
            </Link>
            <button
              type="button"
              className="icon-btn burger"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.ui.close : t.ui.menu}
              onClick={() => setOpen((value) => !value)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" />
                ) : (
                  <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.6" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </header>

      <div className="menu" id="mobile-menu" data-open={open} aria-hidden={!open}>
        <div className="shell menu__top">
          <span className="brand">
            <span className="brand__first">EHsan</span>
            <span className="brand__last">RAHRO</span>
          </span>
          <div className="header-actions">
            <LocaleSwitch locale={locale} label={t.ui.language} />
            <ThemeToggle label={t.ui.theme} />
            <button
              type="button"
              className="icon-btn"
              aria-label={t.ui.close}
              onClick={() => setOpen(false)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </button>
          </div>
        </div>

        <nav className="shell" aria-label={t.ui.menu}>
          <ul className="menu__list">
            {NAV.map((item, index) => (
              <li className="menu__item" key={item.key}>
                <Link
                  href={href(locale, item.path)}
                  className="menu__link"
                  style={{ transitionDelay: `${open ? 90 + index * 55 : 0}ms` }}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                >
                  <span className="menu__num">{String(index + 1).padStart(2, '0')}</span>
                  {t.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="shell menu__foot">
          <a href={`mailto:${'ehssnlahory@gmail.com'}`}>ehssnlahory@gmail.com</a>
          <div className="menu__socials">
            <a href="https://www.instagram.com/ehsan_lahory/" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://github.com/egsanegsan36-lang/" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/ehsan-rahro-591892456/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
