import { allProjects } from './data';
import { LANGUAGES, translations } from './translations';

// --- USTAWIENIA SEO ---
// Po podpięciu własnej domeny zmień tylko tę linię (bez ukośnika na końcu).
export const SITE_URL = 'https://thumbpro-beryl.vercel.app';
// Kod z Google Search Console (metoda "Tag HTML") – sama wartość z content="...".
const GOOGLE_VERIFICATION = 'lLIfYDep49lxUrTJ1ZTnKcLHBWlnK1XiOl9zCT04SYc';

const OG_IMAGE = '/projects/casos (3).webp';

// Waluta musi zgadzać się z cenami w translations.js
const LOCALES = {
  es: { og: ['es_ES'], currency: 'EUR' },
  en: { og: ['en_US', 'en_GB'], currency: 'USD' },
  pl: { og: ['pl_PL'], currency: 'PLN' },
};
// Wersja dla krajów spoza listy
const DEFAULT_LANGUAGE = 'en';

const absolute = (path) => SITE_URL + encodeURI(path);
const pageUrl = (code) => absolute(LANGUAGES.find((l) => l.code === code).path);
const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const offer = (plan, code) => {
  const price = Number(plan.price.replace(/\D/g, ''));
  const priceCurrency = LOCALES[code].currency;
  return {
    '@type': 'Offer',
    name: plan.title,
    description: `${plan.desc} ${plan.features.join(', ')}.`,
    url: `${pageUrl(code)}#precios`,
    ...(plan.monthly
      ? { priceSpecification: { '@type': 'UnitPriceSpecification', price, priceCurrency, unitCode: 'MON' } }
      : { price, priceCurrency }),
  };
};

const structuredData = (code) => {
  const t = translations[code];
  const organization = `${SITE_URL}/#organization`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': organization,
        name: 'ThumbPro+',
        url: pageUrl(code),
        logo: absolute('/projects/logo.png'),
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
        name: t.meta.service,
        serviceType: t.meta.service,
        description: t.meta.description,
        url: pageUrl(code),
        provider: { '@id': organization },
        areaServed: ['ES', 'US', 'GB', 'PL'].map((name) => ({ '@type': 'Country', name })),
        offers: ['starter', 'growth', 'studio'].map((key) => offer(t.services[key], code)),
      },
    ],
  };
};

export const buildHead = (code) => {
  const { title, description } = translations[code].meta;
  const others = LANGUAGES.filter((l) => l.code !== code).flatMap((l) => LOCALES[l.code].og);
  const [locale, ...sameLanguage] = LOCALES[code].og;

  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<link rel="canonical" href="${pageUrl(code)}" />`,
    ...LANGUAGES.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${pageUrl(l.code)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${pageUrl(DEFAULT_LANGUAGE)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="ThumbPro+" />`,
    `<meta property="og:url" content="${pageUrl(code)}" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:locale" content="${locale}" />`,
    ...[...sameLanguage, ...others].map((l) => `<meta property="og:locale:alternate" content="${l}" />`),
    `<meta property="og:image" content="${absolute(OG_IMAGE)}" />`,
    `<meta property="og:image:type" content="image/webp" />`,
    `<meta property="og:image:width" content="1920" />`,
    `<meta property="og:image:height" content="1080" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    GOOGLE_VERIFICATION && `<meta name="google-site-verification" content="${escape(GOOGLE_VERIFICATION)}" />`,
    `<script type="application/ld+json">${JSON.stringify(structuredData(code)).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');
};

// Mapa strony z całym portfolio – w HTML jest tylko pierwszych 12 miniatur, resztę Google znajdzie tutaj
export const buildSitemap = (date) => {
  const images = allProjects
    .map((p) => `    <image:image><image:loc>${escape(absolute(p.img))}</image:loc></image:image>`)
    .join('\n');
  const urls = LANGUAGES.map(
    (l) => `  <url>\n    <loc>${pageUrl(l.code)}</loc>\n    <lastmod>${date}</lastmod>\n${images}\n  </url>`
  ).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
};

export const buildRobots = () => `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
