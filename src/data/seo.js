import { channels, galleries, homeSelection } from './data';
import { games } from './games';
import { pageMeta } from './meta';
import { LANGUAGES, translations } from './translations';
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
const pageUrl = (language, game) => absolute(pathFor(language, game));
const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const offer = (plan, language, game) => {
  const price = Number(plan.price.replace(/\D/g, ''));
  const priceCurrency = LOCALES[language].currency;
  return {
    '@type': 'Offer',
    name: plan.title,
    description: `${plan.features.join(', ').replace(/\u2060/g, '')}.`,
    url: `${pageUrl(language, game)}#precios`,
    ...(plan.monthly
      ? { priceSpecification: { '@type': 'UnitPriceSpecification', price, priceCurrency, unitCode: 'MON' } }
      : { price, priceCurrency }),
  };
};

const structuredData = ({ language, game }) => {
  const t = translations[language];
  const { description } = pageMeta({ language, game });
  const organization = `${SITE_URL}/#organization`;
  const url = pageUrl(language, game);
  const service = game ? games[game][language].link : t.meta.service;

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
      {
        '@type': 'Service',
        name: service,
        serviceType: t.meta.service,
        description,
        url,
        provider: { '@id': organization },
        areaServed: ['ES', 'US', 'GB', 'PL'].map((name) => ({ '@type': 'Country', name })),
        offers: ['starter', 'growth', 'studio'].map((key) => offer(t.services[key], language, game)),
      },
      ...(game
        ? [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'ThumbPro+', item: pageUrl(language) },
                { '@type': 'ListItem', position: 2, name: service, item: url },
              ],
            },
          ]
        : []),
    ],
  };
};

export const buildHead = (route) => {
  const { language, game, notFound } = route;
  const { title, description } = pageMeta(route);
  if (notFound) return [`<title>${escape(title)}</title>`, `<meta name="robots" content="noindex" />`].join('\n    ');

  const url = pageUrl(language, game);
  const others = LANGUAGES.filter((l) => l.code !== language).flatMap((l) => LOCALES[l.code].og);
  const [locale, ...sameLanguage] = LOCALES[language].og;

  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    ...LANGUAGES.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${pageUrl(l.code, game)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${pageUrl(DEFAULT_LANGUAGE, game)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="ThumbPro+" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:locale" content="${locale}" />`,
    ...[...sameLanguage, ...others].map((l) => `<meta property="og:locale:alternate" content="${l}" />`),
    // Podgląd linku (WhatsApp, Discord, X): /public/og, 1200×630
    `<meta property="og:image" content="${absolute(`/og/${game ?? 'thumbpro'}.jpg`)}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    GOOGLE_VERIFICATION && `<meta name="google-site-verification" content="${escape(GOOGLE_VERIFICATION)}" />`,
    `<script type="application/ld+json">${JSON.stringify(structuredData(route)).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');
};

// Mapa strony: każda strona gry ze swoją całą galerią (w HTML jest tylko początek)
const pageImages = (game) => [
  ...channels
    .filter((c) => !game || c.game === game)
    .flatMap((c) => c.videos)
    .filter((video) => video.img)
    .map((video) => `${video.img}-1600.webp`),
  ...(game ? galleries[game] : homeSelection).map((item) => `${item.src}-960.webp`),
];

export const buildSitemap = (date) => {
  const urls = ROUTES.map(({ language, game }) => {
    const images = pageImages(game)
      .map((src) => `    <image:image><image:loc>${escape(absolute(src))}</image:loc></image:image>`)
      .join('\n');
    return `  <url>\n    <loc>${pageUrl(language, game)}</loc>\n    <lastmod>${date}</lastmod>\n${images}\n  </url>`;
  }).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
};

export const buildRobots = () => `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
