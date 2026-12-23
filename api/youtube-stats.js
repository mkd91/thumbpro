/* global process */
// Funkcja serwerowa Vercel: publiczne statystyki z YouTube Data API v3 – wyświetlenia filmów
// (?ids=...) i liczba subskrypcji kanałów (?channels=...). Klucz trzymamy w zmiennej środowiskowej
// YOUTUBE_API_KEY (Vercel → Settings → Environment Variables), dzięki temu nie trafia do kodu strony.
// Bez klucza strona pokazuje zapasowe liczby z data.js.
const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
const CHANNEL_ID = /^UC[A-Za-z0-9_-]{22}$/;
const MAX_IDS = 50; // tyle przyjmuje YouTube w jednym zapytaniu

const parseIds = (value, pattern) =>
  String(value || '')
    .split(',')
    .filter((id) => pattern.test(id))
    .slice(0, MAX_IDS);

const fetchItems = async (resource, ids, key) => {
  if (ids.length === 0) return [];
  const url = `https://www.googleapis.com/youtube/v3/${resource}?part=statistics&id=${ids.join(',')}&key=${key}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`YouTube API ${response.status}`);
  return (await response.json()).items || [];
};

export default async function handler(req, res) {
  const key = process.env.YOUTUBE_API_KEY;
  const videoIds = parseIds(req.query.ids, VIDEO_ID);
  const channelIds = parseIds(req.query.channels, CHANNEL_ID);

  if (!key) return res.status(503).json({ error: 'missing YOUTUBE_API_KEY' });
  if (videoIds.length + channelIds.length === 0) return res.status(400).json({ error: 'no valid ids' });

  try {
    const [videos, channels] = await Promise.all([
      fetchItems('videos', videoIds, key),
      fetchItems('channels', channelIds, key),
    ]);

    const stats = {};
    for (const { id, statistics } of videos) {
      if (statistics.viewCount) stats[id] = { views: Number(statistics.viewCount) };
    }
    for (const { id, statistics } of channels) {
      if (!statistics.hiddenSubscriberCount) stats[id] = { subscribers: Number(statistics.subscriberCount) };
    }

    // Cache na CDN Vercela: świeże przez 6 h, potem odświeżane w tle (oszczędza limit API)
    res.setHeader('Cache-Control', 's-maxage=21600, stale-while-revalidate=86400');
    return res.status(200).json(stats);
  } catch {
    return res.status(502).json({ error: 'youtube unavailable' });
  }
}
