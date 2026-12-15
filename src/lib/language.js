import { LANGUAGES } from '../data/translations';

// Każdy język ma własny adres (/, /en, /pl), żeby Google mógł pokazać właściwą wersję w danym kraju.
export const pathFor = (code) => LANGUAGES.find((l) => l.code === code).path;

export const languageFromPath = (pathname) => {
  const path = pathname.replace(/\/+$/, '') || '/';
  return (LANGUAGES.find((l) => l.path === path) ?? LANGUAGES[0]).code;
};
