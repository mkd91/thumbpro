import { analytics, beforeAfter, channels, creatorVideos, creators, galleries, hasNiche, homeSelection } from './data';
import { games } from './games';
import { pageMeta } from './meta';
import { niches } from './niches';
import { simulator } from './simulator';
import { LANGUAGES, translations } from './translations';
import { VIDEO_WIDTHS } from '../lib/images';
import { ROUTES, pathFor } from '../lib/routes';

// --- USTAWIENIA SEO ---
// Po zmianie domeny popraw tylko tę linię (bez ukośnika na końcu).
export const SITE_URL = 'https://www.thumbpro.es';
// Kod z Google Search Console (metoda "Tag HTML") – sama wartość z content="...".
const GOOGLE_VERIFICATION = 'lLIfYDep49lxUrTJ1ZTnKcLHBWlnK1XiOl9zCT04SYc';

// Waluta musi zgadzać się z cenami w translations.js
const LOCALES = {
  es: { og: ['es_ES'], currency: 'EUR' },
  en: { og: ['en_US', 'en_GB'], currency: 'USD' },
  pl: { og: ['pl_PL'], currency: 'PLN' },
};
// Wersja dla krajów spoza listy
const DEFAULT_LANGUAGE = 'en';

const absolute = (path) => SITE_URL + encodeURI(path);
const pageUrl = (language, page) => absolute(pathFor(language, page));
const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const offer = (plan, route) => {
  const { language } = route;
  const price = Number(plan.price.replace(/\D/g, ''));
  const priceCurrency = LOCALES[language].currency;
  return {
    '@type': 'Offer',
    name: plan.title,
    description: `${plan.features.join(', ').replace(/\u2060/g, '')}.`,
    url: `${pageUrl(language, route)}#precios`,
    ...(plan.monthly
      ? { priceSpecification: { '@type': 'UnitPriceSpecification', price, priceCurrency, unitCode: 'MON' } }
      : { price, priceCurrency }),
  };
};

const structuredData = (route) => {
  const { language, niche, game, creator, simulator: isTool } = route;
  const t = translations[language];
  const topic = niche ? niches[niche] : games[game];
  const tool = isTool && simulator[language];
  const { description } = pageMeta(route);
  const organization = `${SITE_URL}/#organization`;
  const url = pageUrl(language, route);
  const service = topic?.[language].link ?? t.meta.service;
  const client = creators.find((c) => c.id === creator)?.client;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organization,
        name: 'ThumbPro+',
        url: SITE_URL,
        logo: absolute('/logo.png'),
        description: t.meta.description,
        founder: { '@type': 'Person', name: 'Kuba' },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'ThumbPro+',
        url: SITE_URL,
        inLanguage: LANGUAGES.map((l) => l.code),
        publisher: { '@id': organization },
      },
      client
        ? {
            '@type': 'CollectionPage',
            name: `${t.creators.heading} ${client.name}`,
            description,
            url,
            inLanguage: language,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            creator: { '@id': organization },
            about: { '@type': 'Organization', name: client.name, url: client.url },
          }
        : tool
          ? {
              '@type': 'WebApplication',
              name: tool.title,
              description,
              url,
              inLanguage: language,
              applicationCategory: 'DesignApplication',
              operatingSystem: 'Any',
              isAccessibleForFree: true,
              offers: { '@type': 'Offer', price: 0, priceCurrency: LOCALES[language].currency },
              provider: { '@id': organization },
            }
          : {
              '@type': 'Service',
              name: service,
              serviceType: t.meta.service,
              description,
              url,
              provider: { '@id': organization },
              areaServed: ['ES', 'US', 'GB', 'PL'].map((name) => ({ '@type': 'Country', name })),
              offers: ['starter', 'growth', 'studio'].map((key) => offer(t.services[key], route)),
            },
      ...(topic || client || tool
        ? [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { name: 'ThumbPro+', item: pageUrl(language) },
                // Gry leżą w niszy "Gaming"
                ...(game ? [{ name: niches.gaming[language].link, item: pageUrl(language, { niche: 'gaming' }) }] : []),
                { name: client?.name ?? tool?.title ?? service, item: url },
              ].map((item, i) => ({ '@type': 'ListItem', position: i + 1, ...item })),
            },
          ]
        : []),
    ],
  };
};

export const buildHead = (route) => {
  const { language, niche, game, creator, simulator: isTool, legal, notFound } = route;
  const { title, description } = pageMeta(route);
  // Strony prawne są dla ludzi, a nie dla Google (jest w nich adres i NIF)
  if (notFound || legal) return [`<title>${escape(title)}</title>`, `<meta name="robots" content="noindex" />`].join('\n    ');

  const url = pageUrl(language, route);
  const image = (niche && hasNiche(niche) ? niche : null) ?? game ?? creator ?? (isTool ? 'simulador' : 'thumbpro');
  const others = LANGUAGES.filter((l) => l.code !== language).flatMap((l) => LOCALES[l.code].og);
  const [locale, ...sameLanguage] = LOCALES[language].og;

  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...LANGUAGES.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${pageUrl(l.code, route)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${pageUrl(DEFAULT_LANGUAGE, route)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="ThumbPro+" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:locale" content="${locale}" />`,
    ...[...sameLanguage, ...others].map((l) => `<meta property="og:locale:alternate" content="${l}" />`),
    // Podgląd linku (WhatsApp, Discord, X): /public/og, 1200×630
    `<meta property="og:image" content="${absolute(`/og/${image}.jpg`)}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    // Nisza bez pełnego rzędu miniatur czeka z Google, aż będzie co pokazać
    niche && !hasNiche(niche) && `<meta name="robots" content="noindex, follow" />`,
    GOOGLE_VERIFICATION && `<meta name="google-site-verification" content="${escape(GOOGLE_VERIFICATION)}" />`,
    `<script type="application/ld+json">${JSON.stringify(structuredData(route)).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');
};

// Umami: liczy odwiedziny bez plików cookie, tylko na prawdziwej domenie (nie w podglądach Vercela)
export const buildAnalytics = () => {
  const { hostname } = new URL(SITE_URL);
  const domains = `${hostname},${hostname.replace('www.', '')}`;
  return analytics && `<script defer src="https://cloud.umami.is/script.js" data-website-id="${escape(analytics)}" data-domains="${domains}"></script>`;
};

// Nasze pliki miniatur z filmów (reszta obrazków jest na YouTube)
const videoFiles = (videos) =>
  videos.filter((video) => video.img).map(({ img, widths = VIDEO_WIDTHS }) => `${img}-${widths.at(-1)}.webp`);

// Mapa strony: każda strona niszy i gry ze swoją całą galerią (w HTML jest tylko początek)
const pageImages = ({ niche, game, creator, simulator: isTool }) => {
  if (isTool) return [];
  if (creator) {
    const page = creators.find((c) => c.id === creator);
    return [...videoFiles(creatorVideos(page)), ...page.groups.flatMap((group) => group.more).map((item) => `${item.src}-960.webp`)];
  }
  const topic = game ?? niche;
  return [
    ...videoFiles(channels.filter((c) => !topic || c.game === game).flatMap((c) => c.videos)),
    ...(topic ? galleries[topic] : homeSelection).map((item) => `${item.src}-960.webp`),
    ...(topic ? [] : beforeAfter.map((name) => `/antes-despues/${name}-despues-1920.webp`)),
  ];
};

export const buildSitemap = (date) => {
  const urls = ROUTES.filter(({ legal, niche }) => !legal && (!niche || hasNiche(niche))).map((route) => {
    const images = pageImages(route)
      .map((src) => `    <image:image><image:loc>${escape(absolute(src))}</image:loc></image:image>`)
      .join('\n');
    return `  <url>\n    <loc>${pageUrl(route.language, route)}</loc>\n    <lastmod>${date}</lastmod>\n${images}\n  </url>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
};

export const buildRobots = () => `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
