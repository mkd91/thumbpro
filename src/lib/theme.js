import { useSyncExternalStore } from 'react';
import { prefersReducedMotion } from './motion';

// Motyw strony: "light" (domyślny) albo "dark". Początkowy ustawia skrypt w index.html,
// zanim React się wczyta – dzięki temu nie ma mignięcia złych kolorów.
const THEME_COLOR = { dark: '#080c14', light: '#f7faff' };

export const getTheme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

const apply = (theme) => {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
  listeners.forEach((notify) => notify());
};

export const setTheme = (theme) => {
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // brak dostępu do localStorage – motyw działa do końca wizyty
  }
  if (!document.startViewTransition || prefersReducedMotion()) return apply(theme);
  // Gradienty nie zmieniają się płynnie same, więc przenikają się dwa obrazy całej strony (style w index.css)
  const { classList } = document.documentElement;
  classList.add('theme-switching');
  const done = () => classList.remove('theme-switching');
  document.startViewTransition(() => apply(theme)).finished.then(done, done);
};

const listeners = new Set();
const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

// HTML z budowania zawsze ma motyw domyślny (jasny); zapisany wybór wchodzi po wczytaniu strony
export const useTheme = () => useSyncExternalStore(subscribe, getTheme, () => 'light');
