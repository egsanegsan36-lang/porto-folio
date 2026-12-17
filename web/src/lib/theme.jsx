import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

const ThemeContext = createContext(null);
const STORAGE_KEY = 'er-theme';
const THEMES = ['dark', 'light'];

function initialTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (THEMES.includes(stored)) return stored;
  } catch {
    /* storage may be blocked */
  }
  return 'dark';
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#080808' : '#f5f4f1');
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* storage may be blocked */
    }
  }, [theme]);

  /**
   * Theme change with a liquid wipe that originates from the toggle itself.
   * Falls back to an instant swap where the View Transitions API or motion is
   * unavailable.
   */
  const setTheme = useCallback(
    (next, origin) => {
      const apply = () => {
        document.documentElement.dataset.theme = next;
        flushSync(() => setThemeState(next));
      };

      if (!document.startViewTransition || prefersReducedMotion()) {
        apply();
        return;
      }

      const x = origin?.clientX ?? window.innerWidth - 64;
      const y = origin?.clientY ?? 48;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const transition = document.startViewTransition(apply);
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`]
            },
            {
              duration: 620,
              easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
              pseudoElement: '::view-transition-new(root)'
            }
          );
        })
        .catch(() => {
          /* the transition is decoration only */
        });
    },
    []
  );

  const toggleTheme = useCallback(
    (event) => setTheme(theme === 'dark' ? 'light' : 'dark', event),
    [theme, setTheme]
  );

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
