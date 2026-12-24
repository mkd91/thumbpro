import { creators } from '../data/data';
import { LANGUAGES } from '../data/translations';
import { GAMES, games } from '../data/games';

const CREATORS = { es: 'creadores', en: 'creators', pl: 'tworcy' };

// Każdy język, każda gra i każdy twórca mają własny adres, żeby Google mógł pokazać właściwą stronę:
// /, /en, /pl, np. /miniaturas-valorant i /en/valorant-thumbnails oraz /creadores/black i /pl/tworcy/black.
export const pathFor = (language, { game, creator } = {}) => {
  const home = LANGUAGES.find((l) => l.code === language).path;
  const page = game ? games[game].slug[language] : creator && `${CREATORS[language]}/${creator}`;
  return page ? `${home === '/' ? '' : home}/${page}` : home;
};

const PAGES = [{}, ...GAMES.map((game) => ({ game })), ...creators.map(({ id }) => ({ creator: id }))];

// Wszystkie strony: korzysta z tego przeglądarka, prerender i mapa strony
export const ROUTES = LANGUAGES.flatMap(({ code }) => PAGES.map((page) => ({ language: code, ...page, path: pathFor(code, page) })));

export const matchRoute = (pathname) => {
  const path = pathname.replace(/\/+$/, '') || '/';
  const route = ROUTES.find((r) => r.path === path);
  if (route) return route;
  // Nieznany adres: strona 404 w języku z początku ścieżki
  const language = LANGUAGES.find((l) => l.path !== '/' && path.startsWith(`${l.path}/`))?.code ?? 'es';
  return { language, path, notFound: true };
};
