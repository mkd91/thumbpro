import { useEffect, useState } from 'react';
import { featuredCase, successCases } from '../data/data';

// Bieżące wyświetlenia i lajki filmów z case studies (przez /api/youtube-stats).
// Jedno zapytanie na całą stronę; jeśli się nie uda, zostają zapasowe liczby z data.js.
const VIDEO_IDS = [featuredCase, ...successCases].map((c) => c.videoId);
let request = null;

const loadStats = () => {
  request ??= fetch(`/api/youtube-stats?ids=${VIDEO_IDS.join(',')}`)
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null);
  return request;
};

// 342945 -> "343K", 10724 -> "10.7K", 1262773 -> "1.3M" (format pasujący do odliczania)
export const formatCompact = (n) => {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e5) return `${Math.round(n / 1e3)}K`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1).replace(/\.0$/, '')}K`;
  return String(n);
};

// Zwraca { views, likes, live } dla danego case'u
export const useVideoStats = (item) => {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let cancelled = false;
    loadStats().then((data) => {
      if (!cancelled && data?.[item.videoId]) setStats(data[item.videoId]);
    });
    return () => {
      cancelled = true;
    };
  }, [item.videoId]);

  return stats
    ? { views: formatCompact(stats.views), likes: formatCompact(stats.likes), live: true }
    : { views: item.views, likes: item.likes, live: false };
};
