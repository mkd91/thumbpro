import { LANGUAGES } from '../data/translations';
import { GAMES, games } from '../data/games';

// Każdy język i każda gra mają własny adres, żeby Google mógł pokazać właściwą stronę:
// /, /en, /pl oraz np. /miniaturas-valorant, /en/valorant-thumbnails, /pl/miniatury-valorant.
export const pathFor = (language, game = null) => {
  const home = LANGUAGES.find((l) => l.code === language).path;
  return game ? `${home === '/' ? '' : home}/${games[game].slug[language]}` : home;
};

// Wszystkie strony: korzysta z tego przeglądarka, prerender i mapa strony
export const ROUTES = LANGUAGES.flatMap(({ code }) =>
  [null, ...GAMES].map((game) => ({ language: code, game, path: pathFor(code, game) }))
);

export const matchRoute = (pathname) => {
  const path = pathname.replace(/\/+$/, '') || '/';
  const route = ROUTES.find((r) => r.path === path);
  if (route) return route;
  // Nieznany adres: strona 404 w języku z początku ścieżki
  const language = LANGUAGES.find((l) => l.path !== '/' && path.startsWith(`${l.path}/`))?.code ?? 'es';
  return { language, game: null, path, notFound: true };
};
