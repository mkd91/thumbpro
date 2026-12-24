import { creators } from './data';
import { games } from './games';
import { simulator } from './simulator';
import { translations } from './translations';
import { formatSubscribers } from '../lib/number';

const creatorMeta = (language, id) => {
  const { name, subscribers } = creators.find((c) => c.id === id).client;
  return translations[language].creators.meta({ name, subscribers: formatSubscribers(subscribers, language) });
};

// Tytuł i opis strony (karta przeglądarki, Google, podgląd linku)
export const pageMeta = ({ language, game, creator, simulator: tool, notFound }) => {
  if (notFound) return { title: `${translations[language].notFound.title} | ThumbPro+`, description: '' };
  if (creator) return creatorMeta(language, creator);
  if (tool) return simulator[language].meta;
  return game ? games[game][language].meta : translations[language].meta;
};
