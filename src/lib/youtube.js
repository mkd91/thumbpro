import { useSyncExternalStore } from 'react';
import { channels, clients, creatorVideos, creators } from '../data/data';

// Bieżące wyświetlenia i subskrypcje (przez /api/youtube-stats). Jedno zapytanie na całą stronę;
// jeśli się nie uda, zostają zapasowe liczby z data.js.
const VIDEO_IDS = [...new Set(creators.flatMap(creatorVideos).map((v) => v.videoId))].filter(Boolean);
const CHANNEL_IDS = [...new Set([...channels, ...clients].map((c) => c.channelId))];

const NONE = {};
let stats = NONE;
let requested = false;
const listeners = new Set();

const load = () => {
  requested = true;
  fetch(`/api/youtube-stats?ids=${VIDEO_IDS.join(',')}&channels=${CHANNEL_IDS.join(',')}`)
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      if (!data) return;
      stats = data;
      listeners.forEach((notify) => notify());
    })
    .catch(() => {});
};

const subscribe = (notify) => {
  listeners.add(notify);
  if (!requested) load();
  return () => listeners.delete(notify);
};

export const useYouTubeStats = () => {
  const live = useSyncExternalStore(subscribe, () => stats, () => NONE);
  return {
    views: (video) => live[video.videoId]?.views ?? video.views ?? 0,
    subscribers: (channel) => live[channel.channelId]?.subscribers ?? channel.subscribers,
  };
};
