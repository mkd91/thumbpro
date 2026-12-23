import { useSyncExternalStore } from 'react';

// Motyw strony: "light" (domyślny) albo "dark". Początkowy ustawia skrypt w index.html,
// zanim React się wczyta – dzięki temu nie ma mignięcia złych kolorów.
const THEME_COLOR = { dark: '#0d0c0b', light: '#ffffff' };

export const getTheme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

export const setTheme = (theme) => {
  const html = document.documentElement;
  // Płynne przejście kolorów tylko na czas przełączenia
  html.classList.add('theme-switching');
  html.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // brak dostępu do localStorage – motyw działa do końca wizyty
  }
  setTimeout(() => html.classList.remove('theme-switching'), 450);
  listeners.forEach((notify) => notify());
};

const listeners = new Set();
const subscribe = (notify) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

// HTML z budowania zawsze ma motyw domyślny (jasny); zapisany wybór wchodzi po wczytaniu strony
export const useTheme = () => useSyncExternalStore(subscribe, getTheme, () => 'light');
