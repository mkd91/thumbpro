import { games } from './games';
import { translations } from './translations';

// Tytuł i opis strony (karta przeglądarki, Google, podgląd linku)
export const pageMeta = ({ language, game, notFound }) => {
  if (notFound) return { title: `${translations[language].notFound.title} | ThumbPro+`, description: '' };
  return game ? games[game][language].meta : translations[language].meta;
};
