import { creators } from './data';
import { games } from './games';
import { legal } from './legal';
import { niches } from './niches';
import { simulator } from './simulator';
import { translations } from './translations';
import { formatSubscribers } from '../lib/number';

const creatorMeta = (language, id) => {
  const { name, subscribers } = creators.find((c) => c.id === id).client;
  return translations[language].creators.meta({ name, subscribers: formatSubscribers(subscribers, language) });
};

// Tytuł i opis strony (karta przeglądarki, Google, podgląd linku)
export const pageMeta = ({ language, niche, game, creator, simulator: tool, legal: legalPage, notFound }) => {
  if (notFound) return { title: `${translations[language].notFound.title} | ThumbPro+`, description: '' };
  if (creator) return creatorMeta(language, creator);
  if (tool) return simulator[language].meta;
  if (legalPage) return { title: `${legal[language][legalPage].title} | ThumbPro+`, description: '' };
  if (niche) return niches[niche][language].meta;
  return game ? games[game][language].meta : translations[language].meta;
};
