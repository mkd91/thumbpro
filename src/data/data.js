import { niches } from './niches';

// --- STATYSTYKI ---
export const stats = [
  { key: "thumbnails", value: { es: "5.000+", en: "5,000+", pl: "5000+" } },
  { key: "clients", value: "80+" },
  { key: "years", value: "7" },
  { key: "delivery", value: { es: "24–48 h", en: "24–48h", pl: "24–48 h" } },
];

// --- MEDIA SPOŁECZNOŚCIOWE ---
// Profile w stopce i pod formularzem. W kółku jest pierwsza litera nazwy.
export const social = [{ name: 'X', handle: '@KubaFX', url: 'https://x.com/KubaFX' }];

// --- KALENDARZ ---
// Link do strony rezerwacji (Kalendarz Google: "https://calendar.app.google/…"). Dopóki jest null, formularz
// "Llamada de 15 min" wysyła prośbę mailem, a termin potwierdzasz sam.
export const callUrl = null;

// --- STATYSTYKI ---
// Website ID z Umami (np. "94db1cb1-74f4-4a40-ad6c-962362670409"). Dopóki jest null, nic nie jest liczone.
export const analytics = null;

// --- MINIATURY ---
// Pliki w /public/miniaturas: <zestaw>-<nr>-400/640/960.webp (ściana i siatka) oraz -1600.avif (podgląd).
// Nowe miniatury: dodaj pliki z kolejnym numerem i zwiększ liczbę. Najmocniejsze mają najniższe numery.
const gallery = (set, count, topic) =>
  Array.from({ length: count }, (_, i) => {
    const id = `${set}-${String(i + 1).padStart(2, '0')}`;
    return { id, ...topic, src: `/miniaturas/${id}` };
  });

const games = {
  valorant: gallery('valorant', 52, { niche: 'gaming', game: 'valorant' }),
  'overwatch-2': gallery('overwatch-2', 41, { niche: 'gaming', game: 'overwatch-2' }),
  'marvel-rivals': gallery('marvel-rivals', 31, { niche: 'gaming', game: 'marvel-rivals' }),
  deadlock: gallery('deadlock', 16, { niche: 'gaming', game: 'deadlock' }),
  cs2: gallery('cs2', 8, { niche: 'gaming', game: 'cs2' }),
};
const vlogs = gallery('vlogs', 14, { niche: 'entertainment' });

const byId = Object.fromEntries([...Object.values(games), vlogs].flat().map((item) => [item.id, item]));
// Podane miniatury na początek, a potem reszta zestawu
const startWith = (ids, items) => [...ids.map((id) => byId[id]), ...items.filter(({ id }) => !ids.includes(id))];

// Rozkłada kilka list równomiernie, żeby obok siebie nie było samych miniatur z jednej gry
const spread = (lists) =>
  lists
    .flatMap((list) => list.map((item, i) => [(i + 0.5) / list.length, item]))
    .sort((a, b) => a[0] - b[0])
    .map(([, item]) => item);

// Te idą pierwsze: na stronie głównej, w pasku pod nagłówkiem i na stronie swojej niszy
const bestOfVlogs = ['vlogs-02', 'vlogs-04', 'vlogs-01', 'vlogs-12', 'vlogs-09', 'vlogs-06'];
const bestOfGames = [
  'valorant-02', 'deadlock-01', 'overwatch-2-16', 'marvel-rivals-01', 'cs2-04', 'valorant-29',
  'overwatch-2-01', 'marvel-rivals-10', 'valorant-42', 'deadlock-06', 'overwatch-2-03', 'valorant-01',
  'marvel-rivals-11', 'overwatch-2-08',
];

// Miniatury każdej gry i każdej niszy (teksty: games.js i niches.js).
// Nowa nisza: gallery('finanzas', 6, { niche: 'business' }) i pliki finanzas-01-400.webp… Ta sama miniatura może być w dwóch.
export const galleries = {
  ...games,
  business: gallery('finanzas', 0, { niche: 'business' }),
  tech: gallery('tech', 0, { niche: 'tech' }),
  health: [byId['vlogs-01'], ...gallery('salud', 0, { niche: 'health' })],
  entertainment: startWith(bestOfVlogs, vlogs),
  education: gallery('educacion', 0, { niche: 'education' }),
  news: gallery('noticias', 0, { niche: 'news' }),
  gaming: startWith(bestOfGames, spread(Object.values(games))),
};

// Nisza jest na stronie (zakładka, własna strona, stopka, mapa strony), gdy ma czym się pokazać.
// Budowanie z HUECOS=1 pokazuje wszystkie, z pustymi miejscami na miniatury: tylko do kopii próbnej, nie na prawdziwą stronę.
const ENOUGH = 3;
export const PREVIEW_SLOTS = import.meta.env.HUECOS ? 6 : 0;
export const hasNiche = (niche) => galleries[niche].length >= ENOUGH;
export const visibleNiches = Object.keys(niches).filter((niche) => PREVIEW_SLOTS || hasNiche(niche));

// Strona główna pokazuje nisze po równo: po jednej miniaturze z każdej, w kółko, także z tych dodanych później.
// Gier jest najwięcej, ale dostają tylko co trzecie miejsce. `place` mówi, które w danej trójce.
const others = visibleNiches.filter((niche) => niche !== 'gaming' && hasNiche(niche)).map((niche) => galleries[niche]);
const inTurns = [...new Set(others.flat().flatMap((_, i) => others.map((list) => list[i])).filter(Boolean))];
const mix = (count, place) =>
  Array.from({ length: Math.min(count, Math.floor(inTurns.length / 2) * 3) / 3 }, (_, i) => {
    const trio = inTurns.slice(i * 2, i * 2 + 2);
    trio.splice(place(i), 0, galleries.gaming[i]);
    return trio;
  }).flat();

// Zakładka "Todo" na stronie głównej: po `STEP` miniatur, kolejne po kliknięciu "Cargar más". W kolejnych rzędach gra jest
// w innej kolumnie. Gdy skończą się inne nisze, ostatnią porcję dopełniają gry.
export const STEP = 12;
const mixed = mix(Infinity, (row) => [2, 0, 1][row % 3]);
export const homeSelection = [...new Set([...mixed, ...galleries.gaming])].slice(0, Math.ceil(mixed.length / STEP) * STEP);

// Suwak "antes / después" na stronie głównej. Każda para to dwa obrazki tego samego kadru:
// /antes-despues/<n>-antes-{640,1200,1920}.webp i <n>-despues-{320,640,1200,1920}.webp
export const beforeAfter = ['1', '2', '3'];

// Miniatury na zakrzywionym ekranie w Hero i w udawanym feedzie. Trzy ostatnie na początku, żeby na środku ekranu
// (to piąte miejsce, patrz ArcStrip) były od razu te najlepsze.
const wall = mix(30, () => 2);
export const homeWall = [...wall.slice(-3), ...wall.slice(0, -3)];

// --- KANAŁY KLIENTÓW ---
// Wyświetlenia i subskrypcje: stan z 23.12.2026, na stronie podmieniane na bieżące z YouTube.
// Film bez `img` bierze miniaturę z YouTube. `quote` to dosłowny fragment opinii z translations.js (bez niej nie ma cytatu).
export const channels = [
  {
    id: 'black',
    game: 'valorant',
    name: "Black Valorant en Español",
    url: "https://www.youtube.com/@BlackValorantenEspa%C3%B1ol",
    channelId: "UCD9BOMWDn1bHnHSZvoMuWOA",
    avatar: "/canales/black.webp",
    subscribers: 613000,
    quote: {
      es: "Entienden rápido lo que les pido y muchas veces incluso mejoran la idea inicial.",
      en: "They quickly understand what I ask for and often even improve on the initial idea.",
      pl: "Szybko łapią, o co mi chodzi, a często nawet ulepszają mój pomysł.",
    },
    videos: [
      {
        videoId: "dCkyxe8oR2s",
        title: "2 RADIANT vs 5 BRONCES con un JUGADOR VCT INFILTRADO",
        img: "/miniaturas/casos/2-radiant-vs-5-bronces",
        views: 1288743,
      },
      {
        videoId: "ChXStu_YFHI",
        title: "¡1 ISO RADIANTE VS 5 HIERROS!",
        img: "/miniaturas/casos/1-iso-vs-5-hierros",
        views: 636300,
      },
      {
        videoId: "IWKrOdZ2C6E",
        title: "¡20 TIPS RÁPIDOS que DEBERÍAS SABER en VALORANT!",
        views: 465198,
      },
    ],
  },
  {
    id: 'toniki',
    game: 'overwatch-2',
    name: "Toniki",
    url: "https://www.youtube.com/@Toniki",
    channelId: "UCsAIvqySBC0JBPYSVd-QmOw",
    avatar: "/canales/toniki.webp",
    subscribers: 298000,
    quote: {
      es: "Trabajar con este equipo es lo mejor para un creador de contenido como yo.",
      en: "Working with this team is the best thing for a content creator like me.",
      pl: "Praca z tym zespołem to najlepsze, co może spotkać takiego twórcę jak ja.",
    },
    videos: [
      {
        videoId: "v7nEwVLIN6I",
        title: "No conocía ESTE JUEGO y… ¿ES MEJOR QUE OVERWATCH?",
        img: "/miniaturas/casos/es-mejor-que-overwatch",
        views: 554431,
      },
      {
        videoId: "d-gjtlsqRiE",
        title: "ESTO PASA Cuando un HACKER Juega sin HACKS en Overwatch 2",
        views: 314310,
      },
      {
        videoId: "4OLVR92U6i4",
        title: "SIEMPRE HAS APUNTADO MAL EN OVERWATCH (GUÍA DE AIM)",
        views: 213672,
      },
    ],
  },
  {
    id: 'toniki-rivals',
    game: 'marvel-rivals',
    name: "Toniki Marvel Rivals",
    url: "https://www.youtube.com/@Tonikirivals",
    channelId: "UCQizySsPNx32IlKT_LmBGUQ",
    avatar: "https://yt3.googleusercontent.com/sntLM95vcCJCys1PuEeMoxmBnsaGok3XryUgyprJw6DZkmr3FOW_7wdWHi3pNdmlJk01SSmLlA=s176-c-k-c0x00ffffff-no-rj",
    subscribers: 89900,
    quote: {
      es: "Tiene iniciativa creativa y siempre está aprendiendo. No lo cambiaría por nadie ahora mismo.",
      en: "They have creative initiative and are always learning. I wouldn't trade them for anyone else right now.",
      pl: "Ma inicjatywę twórczą i ciągle się uczy. Teraz nie zamieniłbym go na nikogo.",
    },
    videos: [
      {
        videoId: "VupOdkx5P7o",
        title: "TODOS LOS HÉROES de MARVEL RIVALS EXPLICADOS (33 HÉROES)",
        img: "/miniaturas/casos/heroes-marvel-rivals",
        views: 349899,
      },
      {
        videoId: "E7wdHXc6hD4",
        title: "MI PRIMERA VEZ CON NIGHTCRAWLER (me leyó la Biblia)",
        views: 166380,
      },
      {
        videoId: "jZtr-Bon_nM",
        title: "Marvel Rivals tiene 6 meses para cambiar",
        views: 94540,
      },
    ],
  },
  {
    id: 'zok3r',
    game: 'deadlock',
    name: "ZoK3R Deadlock",
    url: "https://www.youtube.com/@ZoK3RDeadlock",
    channelId: "UCKT121ijYlp4Y6yZtlmZ8PA",
    avatar: "/canales/zok3r.webp",
    subscribers: 11800,
    videos: [
      {
        videoId: "NHyMwpI0dXQ",
        title: "*NUEVA* GUÍA COMPLETA de DEADLOCK para PRINCIPIANTES",
        views: 168387,
      },
      {
        videoId: "6kK04MlIxKE",
        title: "ASÍ JUEGAN SU ROL los MEJORES del MUNDO en Deadlock | Guía Completa",
        views: 113710,
      },
      {
        videoId: "b0g2pdlGUJQ",
        title: "50 cosas que aprendí tras 2000h en Deadlock",
        views: 113651,
      },
      {
        videoId: "eumpqi2VirI",
        title: "GUÍA COMPLETA de DEADLOCK para PRINCIPIANTES",
        img: "/miniaturas/deadlock-10",
        views: 109866,
      },
    ],
  },
];

// --- KLIENCI (pod zdaniem o autorze i w opiniach, w tej samej kolejności co reviews w translations.js) ---
export const clients = [
  {
    name: "Black Valorant en Español",
    short: "Black",
    image: "/canales/black.webp",
    channelId: "UCD9BOMWDn1bHnHSZvoMuWOA",
    subscribers: 613000,
    url: "https://www.youtube.com/@BlackValorantenEspa%C3%B1ol",
  },
  {
    name: "Toniki",
    short: "Toniki",
    image: "/canales/toniki.webp",
    channelId: "UCsAIvqySBC0JBPYSVd-QmOw",
    subscribers: 298000,
    url: "https://www.youtube.com/@Toniki",
  },
  {
    name: "StarWraith",
    short: "StarWraith",
    image: "/canales/starwraith.webp",
    channelId: "UCdA-7YYxcgd0hLg6QwgNHYQ",
    subscribers: 172000,
    url: "https://www.youtube.com/@iamStarWraith",
  },
];

// --- WYRÓŻNIONY FILM (pierwszy w scenie "feed" i przykład w symulatorze) ---
// `widths`: rozmiary pliku, jeśli inne niż 640, 960 i 1600.
export const featuredCase = {
  title: "SI CRUZAS LA LÍNEA GANAS 100€",
  img: "/miniaturas/casos/si-cruzas-la-linea",
  widths: [640, 960, 1280],
  avatar: "/canales/black.webp",
  videoId: "VWx8QlHNFNI",
  channel: "Black Valorant en Español",
  views: 407385,
};

// --- TWÓRCY ---
// Teczki na stronie głównej i strona każdego twórcy (np. /creadores/black).
// `groups`: miniatury z podziałem na kanały (Toniki ma dwa):
//   `videos` – duże, z wyświetleniami, od najczęściej oglądanych (pierwszych pięć jest też w teczce),
//   `more` – pozostałe z portfolio zrobione dla tego kanału.
// `quote`: dosłowny fragment opinii z translations.js (opcjonalnie).
// `headline`: nagłówek przy teczce na stronie głównej. Dostaje wyświetlenia najpopularniejszego filmu ("1,2 M de visitas")
//   i subskrypcje kanału ("11,8 K"), zawsze bieżące.
// `made`: ile miniatur dla niego powstało, np. 1200 (na stronie "+1.200 miniaturas"; null – nic).
// `colors`: tył teczki od góry do dołu (ostatni to też kolor cienia).
// `glass`: szkło z przodu teczki u góry i u dołu, półprzezroczyste; `onGlass` – kolor napisów na nim.
// `panel`: nagłówek strony twórcy u góry i u dołu; `onPanel` – kolor napisów na nim.
const [black, toniki, tonikiRivals, zok3r] = channels;
const pick = (game, numbers) => numbers.map((n) => byId[`${game}-${String(n).padStart(2, '0')}`]);

export const creators = [
  {
    id: 'black',
    client: clients[0],
    made: 1000,
    headline: {
      es: (views) => `${views} en un solo vídeo`,
      en: (views) => `${views} on a single video`,
      pl: (views) => `${views} jednego filmu`,
    },
    quote: black.quote,
    colors: ['#ff4a5a', '#f5203a', '#b90a1d'],
    glass: ['rgb(255 122 132 / 0.6)', 'rgb(214 12 36 / 0.86)'],
    onGlass: '#ffffff',
    panel: ['#e8162c', '#bf0b1e'],
    onPanel: '#ffffff',
    groups: [
      {
        channel: black,
        videos: [
          ...black.videos,
          {
            videoId: "RPTw-7sJFf0",
            title: "20 PRO TIPS que DEBERÍAS SABER en VALORANT (2026)",
            img: "/miniaturas/valorant-07",
            views: 451000,
          },
          featuredCase,
        ],
        more: pick('valorant', [2, 4, 9, 21, 27, 10, 11, 13, 20, 24, 29, 32, 33, 35, 42, 45]),
      },
    ],
  },
  {
    id: 'toniki',
    client: clients[1],
    made: 1200,
    headline: {
      es: () => "Más de 4 años trabajando con él",
      en: () => "Working with him for over 4 years",
      pl: () => "Ponad 4 lata współpracy",
    },
    quote: tonikiRivals.quote,
    colors: ['#ffb670', '#f4923f', '#c9661c'],
    glass: ['rgb(255 214 170 / 0.62)', 'rgb(240 142 62 / 0.86)'],
    onGlass: '#1a0d05',
    panel: ['#f8a052', '#ec8a37'],
    onPanel: '#1a0d05',
    groups: [
      {
        channel: toniki,
        videos: toniki.videos,
        more: [...pick('overwatch-2', [2, 3, 4, 6, 10, 12, 13, 16, 23, 25, 26, 29, 30, 37]), ...pick('vlogs', [9])],
      },
      {
        channel: tonikiRivals,
        videos: [
          ...tonikiRivals.videos.slice(0, 2),
          {
            videoId: "MQe3p4dIB38",
            title: "MI PRIMERA VEZ CON DEADPOOL: QUE ROL ES MEJOR?",
            img: "/miniaturas/marvel-rivals-01",
            views: 99000,
          },
          ...tonikiRivals.videos.slice(2),
          {
            videoId: "Hb6ZRzCeag8",
            title: "EL FIN DE LA TRILOGÍA de KINGSMAN: LOS CECE FILES",
            img: "/miniaturas/marvel-rivals-03",
            views: 94000,
          },
          {
            videoId: "VlZD0CvUeLo",
            title: "ASÍ CONSIGO LLEGAR A CELESTIAL en MARVEL RIVALS!!",
            img: "/miniaturas/marvel-rivals-15",
            views: 90000,
          },
        ],
        more: galleries['marvel-rivals'].filter(({ id }) => !['marvel-rivals-01', 'marvel-rivals-03', 'marvel-rivals-15'].includes(id)),
      },
    ],
  },
  {
    id: 'starwraith',
    client: clients[2],
    made: 1000,
    headline: {
      es: (views) => `${views} con una guía para principiantes`,
      en: (views) => `${views} on a beginner's guide`,
      pl: (views) => `${views} poradnika dla początkujących`,
    },
    quote: {
      es: "Trabajar con este equipo de miniaturas es, sin exagerar, una de las mejores decisiones que he tomado como creador de contenido.",
      en: "Working with this thumbnail team is, without exaggeration, one of the best decisions I've made as a content creator.",
      pl: "Współpraca z tym zespołem od miniatur to bez przesady jedna z najlepszych decyzji, jakie podjąłem jako twórca.",
    },
    colors: ['#5d524d', '#3a322e', '#1a1614'],
    glass: ['rgb(140 126 119 / 0.55)', 'rgb(34 28 25 / 0.88)'],
    onGlass: '#ffffff',
    panel: ['#332c29', '#1a1614'],
    onPanel: '#ffffff',
    groups: [
      {
        // Filmy z jego dwóch kanałów, bez rozróżnienia
        channel: clients[2],
        videos: [
          {
            videoId: "KPCMPwo8qhQ",
            title: "GUÍA COMPLETA para PRINCIPIANTES de ARC RAIDERS | Aprende Tips, PVP y SECRETOS para DOMINAR",
            views: 278437,
          },
          {
            videoId: "3fy4dsJcmBk",
            title: "El NUEVO MEJOR 5 STACK (5 POVS)",
            views: 231021,
          },
          {
            videoId: "Vj3oSC8Cgxc",
            title: "ASÍ SUBÍ MIS BANCOS EN 24 HORAS en ARC RAIDERS - GUÍA PARA PRINCIPIANTES",
            views: 157823,
          },
          {
            videoId: "dmkerqFKtZo",
            title: "GUÍA DEFINITIVA DE ARCS - Trucos y Consejos para DESTRUIR a TODOS con MENOS RECURSOS y RIESGOS",
            views: 131121,
          },
          {
            videoId: "XTLHdOcKbxI",
            title: "No nos van a ganar 8 hierros ¿VERDAD? 2 vs 8 Hierros ft.Franluque | Parte 1",
            views: 98215,
          },
        ],
        more: [...pick('valorant', [3, 15, 6, 25, 28, 36, 37, 40, 43, 44, 47, 48, 49, 50, 52]), ...pick('cs2', [3, 5, 8])],
      },
    ],
  },
  {
    id: 'zok3r',
    client: { ...zok3r, short: "ZoK3R", image: zok3r.avatar },
    made: 500,
    headline: {
      es: (views, subscribers) => `${views} con ${subscribers} suscriptores`,
      en: (views, subscribers) => `${views} with ${subscribers} subscribers`,
      pl: (views, subscribers) => `${views} przy ${subscribers} subskrypcji`,
    },
    colors: ['#ffffff', '#e9e5e0', '#bdb6ae'],
    glass: ['rgb(255 255 255 / 0.58)', 'rgb(240 236 231 / 0.88)'],
    onGlass: '#18120e',
    panel: ['#e7e3de', '#d3cdc6'],
    onPanel: '#18120e',
    groups: [
      {
        channel: zok3r,
        videos: zok3r.videos,
        // Bez miniatur dwóch poradników, które są już wyżej
        more: galleries.deadlock.filter(({ id }) => !['deadlock-03', 'deadlock-10'].includes(id)),
      },
    ],
  },
];

// --- SCENA "FEED" NA STRONIE GŁÓWNEJ ---
// Filmy, które po kolei zapalają się w feedzie (pierwszy świeci od początku). Liczba zgodna z SLOTS w sections/Feed.jsx.
const starwraithVideos = creators[2].groups[0].videos;
export const spotlight = [
  featuredCase,
  { ...toniki.videos[0], channel: toniki.name, avatar: toniki.avatar },
  { ...starwraithVideos[0], channel: clients[2].name, avatar: clients[2].image },
  { ...tonikiRivals.videos[0], channel: tonikiRivals.name, avatar: tonikiRivals.avatar },
  { ...zok3r.videos[0], channel: zok3r.name, avatar: zok3r.avatar },
];

export const creatorVideos = (creator) => creator.groups.flatMap((group) => group.videos);

// Pięć miniatur w teczce: filmy, a gdy jest ich za mało – pozostałe miniatury twórcy
export const folderSheets = (creator) =>
  [...creatorVideos(creator), ...creator.groups[0].more.map(({ src }) => ({ img: src, widths: [640, 960] }))].slice(0, 5);
