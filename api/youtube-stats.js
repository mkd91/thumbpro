/* global process */
// Funkcja serwerowa Vercel: publiczne statystyki filmów (wyświetlenia, lajki) z YouTube Data API v3.
// Klucz trzymamy w zmiennej środowiskowej YOUTUBE_API_KEY (Vercel → Settings → Environment Variables),
// dzięki temu nie trafia do kodu strony. Bez klucza strona pokazuje zapasowe liczby z data.js.
const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;

export default async function handler(req, res) {
  const key = process.env.YOUTUBE_API_KEY;
  const ids = String(req.query.ids || '')
    .split(',')
    .filter((id) => VIDEO_ID.test(id))
    .slice(0, 10);

  if (!key) return res.status(503).json({ error: 'missing YOUTUBE_API_KEY' });
  if (ids.length === 0) return res.status(400).json({ error: 'no valid video ids' });

  try {
    const url = `https://www.googleapis.com/youtube/v3/videos?part=statistics&id=${ids.join(',')}&key=${key}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`YouTube API ${response.status}`);
    const data = await response.json();

    const stats = Object.fromEntries(
      (data.items || []).map((video) => [
        video.id,
        { views: Number(video.statistics.viewCount), likes: Number(video.statistics.likeCount) },
      ])
    );

    // Cache na CDN Vercela: świeże przez 6 h, potem odświeżane w tle (oszczędza limit API)
    res.setHeader('Cache-Control', 's-maxage=21600, stale-while-revalidate=86400');
    return res.status(200).json(stats);
  } catch {
    return res.status(502).json({ error: 'youtube unavailable' });
  }
}
