import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

import { useI18n } from '../lib/i18n.jsx';
import { useTheme } from '../lib/theme.jsx';
import { useScrolled } from '../lib/useReveal.js';
import { Close, Menu, Moon, Sun, socialIcon } from './Icons.jsx';
import { useContent } from '../lib/content.jsx';

const NAV = [
  { key: 'nav.home', to: '' },
  { key: 'nav.about', to: 'about' },
  { key: 'nav.projects', to: 'projects' },
  { key: 'nav.skills', hash: 'skills' },
  { key: 'nav.resume', to: 'resume' },
  { key: 'nav.contact', to: 'contact' }
];

export function Header() {
  const { t, path, lang, switchTo } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const { data } = useContent();
  const scrolled = useScrolled(16);
  const [open, setOpen] = useState(false);
  const burgerRef = useRef(null);
  const closeRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
      burgerRef.current?.focus();
    };
  }, [open]);

  const profile = data?.profile;
  const socials = profile?.socials || [];

  return (
    <header className={`hdr ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="shell hdr__inner">
        <Link className="brand" to={path()} aria-label="Ehsan Rahro">
          <span className="brand__mark" aria-hidden="true">
            ER
          </span>
          <span className="brand__text" dir="ltr" lang="en" aria-hidden="true">
            EHSAN<span className="brand__accent">RAHRO</span>
          </span>
        </Link>

        <nav className="hdr__nav" aria-label={t('nav.home')}>
          {NAV.map((item) =>
            item.hash ? (
              <Link key={item.key} className="hdr__link" to={`${path()}#${item.hash}`}>
                {t(item.key)}
              </Link>
            ) : (
              <NavLink
                key={item.key}
                className={({ isActive }) => `hdr__link ${isActive ? 'is-active' : ''}`}
                to={path(item.to)}
                end={item.to === ''}
              >
                {t(item.key)}
              </NavLink>
            )
          )}
        </nav>

        <div className="hdr__actions">
          <div className="seg" role="group" aria-label={t('action.switchLang')}>
            <button
              type="button"
              className={lang === 'fa' ? 'is-on' : ''}
              onClick={() => lang !== 'fa' && switchTo('fa')}
              aria-pressed={lang === 'fa'}
            >
              فا
            </button>
            <button
              type="button"
              className={lang === 'en' ? 'is-on' : ''}
              onClick={() => lang !== 'en' && switchTo('en')}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="iconbtn"
            onClick={toggleTheme}
            aria-label={t('action.switchTheme')}
            title={t('action.switchTheme')}
          >
            <span className="iconbtn__swap">{theme === 'dark' ? <Sun /> : <Moon />}</span>
          </button>

          <Link className="btn btn--primary btn--sm hdr__cta" to={path('contact')}>
            {t('action.contact')}
          </Link>

          <button
            ref={burgerRef}
            type="button"
            className="iconbtn hdr__burger"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? t('action.close') : t('action.menu')}
          >
            {open ? <Close /> : <Menu />}
          </button>
        </div>
      </div>

      <div
        id="site-menu"
        className={`mmenu ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={t('action.menu')}
        inert={open ? undefined : ''}
      >
        <div className="mmenu__top shell">
          <span className="mmenu__eyebrow">{profile?.wordmark || 'EHSAN RAHRO'}</span>
          <button
            ref={closeRef}
            type="button"
            className="iconbtn"
            onClick={() => setOpen(false)}
            aria-label={t('action.close')}
          >
            <Close />
          </button>
        </div>

        <nav className="mmenu__nav shell">
          {NAV.map((item, index) => {
            const to = item.hash ? `${path()}#${item.hash}` : path(item.to);
            return (
              <Link
                key={item.key}
                to={to}
                className="mmenu__link"
                style={{ '--i': index }}
                onClick={() => setOpen(false)}
              >
                <span className="mmenu__num">{String(index + 1).padStart(2, '0')}</span>
                <span>{t(item.key)}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mmenu__foot shell">
          <div className="mmenu__row">
            <div className="seg" role="group" aria-label={t('action.switchLang')}>
              <button
                type="button"
                className={lang === 'fa' ? 'is-on' : ''}
                onClick={() => lang !== 'fa' && switchTo('fa')}
              >
                فارسی
              </button>
              <button
                type="button"
                className={lang === 'en' ? 'is-on' : ''}
                onClick={() => lang !== 'en' && switchTo('en')}
              >
                English
              </button>
            </div>
            <button type="button" className="btn btn--ghost btn--sm" onClick={toggleTheme}>
              {theme === 'dark' ? <Sun /> : <Moon />}
              {t('action.switchTheme')}
            </button>
          </div>
          <div className="mmenu__socials">
            {socials.map((social) => {
              const Icon = socialIcon(social.id);
              return (
                <a
                  key={social.id}
                  className="iconbtn iconbtn--ghost"
                  href={social.url}
                  target={social.url.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer noopener"
                  aria-label={social.label}
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
