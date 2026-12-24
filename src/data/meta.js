import { creatorVideos, creators } from './data';
import { games } from './games';
import { translations } from './translations';
import { formatSubscribers, formatViews, sum } from '../lib/number';

// Strona twórcy: opis układa się sam z liczb w data.js
const creatorMeta = (language, id) => {
  const creator = creators.find((c) => c.id === id);
  const { name, subscribers } = creator.client;
  const videos = creatorVideos(creator);
  const views = sum(videos.map((video) => video.views ?? 0));
  return translations[language].creators.meta({
    name,
    subscribers: formatSubscribers(subscribers, language),
    videos: videos.length,
    views: views && formatViews(views, language),
  });
};

// Tytuł i opis strony (karta przeglądarki, Google, podgląd linku)
export const pageMeta = ({ language, game, creator, notFound }) => {
  if (notFound) return { title: `${translations[language].notFound.title} | ThumbPro+`, description: '' };
  if (creator) return creatorMeta(language, creator);
  return game ? games[game][language].meta : translations[language].meta;
};
