// --- STATYSTYKI ---
export const stats = [
  { key: "thumbnails", value: { es: "5.000+", en: "5,000+", pl: "5000+" } },
  { key: "clients", value: "80+" },
  { key: "years", value: "7" },
  { key: "delivery", value: { es: "24–48 h", en: "24–48h", pl: "24–48 h" } },
];

// --- KALENDARZ ---
// Link do rezerwacji (np. "https://cal.com/kubafx/15min"). Dopóki jest null, formularz
// "Llamada de 15 min" wysyła prośbę mailem, a termin potwierdzasz sam.
export const callUrl = null;

// --- MINIATURY ---
// Pliki w /public/miniaturas: <gra>-<nr>-400/640/960.webp (ściana i siatka) oraz -1600.avif (podgląd).
// Nowe miniatury: dodaj pliki z kolejnym numerem i zwiększ liczbę. Najmocniejsze mają najniższe numery.
const gallery = (game, count) =>
  Array.from({ length: count }, (_, i) => {
    const id = `${game}-${String(i + 1).padStart(2, '0')}`;
    return { id, game, src: `/miniaturas/${id}` };
  });

export const galleries = {
  valorant: gallery('valorant', 52),
  'overwatch-2': gallery('overwatch-2', 41),
  'marvel-rivals': gallery('marvel-rivals', 31),
  cs2: gallery('cs2', 8),
  vlogs: gallery('vlogs', 14),
};

const byId = Object.fromEntries(Object.values(galleries).flat().map((item) => [item.id, item]));

// Wybór na stronę główną (całość jest na stronach gier)
export const homeSelection = [
  'valorant-02', 'overwatch-2-01', 'marvel-rivals-01',
  'vlogs-02', 'valorant-01', 'overwatch-2-07',
  'marvel-rivals-11', 'cs2-01', 'valorant-03',
  'valorant-05', 'vlogs-01', 'overwatch-2-08',
].map((id) => byId[id]);

// Rozkłada kilka list równomiernie, żeby obok siebie nie było samych miniatur z jednej gry
const spread = (lists) =>
  lists
    .flatMap((list) => list.map((item, i) => [(i + 0.5) / list.length, item]))
    .sort((a, b) => a[0] - b[0])
    .map(([, item]) => item);

// Miniatury na zakrzywionym ekranie w Hero i w udawanym feedzie
export const homeWall = spread([
  galleries.valorant.slice(0, 14),
  galleries['overwatch-2'].slice(0, 11),
  galleries['marvel-rivals'].slice(0, 9),
  galleries.vlogs.slice(0, 5),
  galleries.cs2.slice(0, 3),
]);

// --- KANAŁY KLIENTÓW ---
// Wyświetlenia i subskrypcje: stan z 23.12.2026, na stronie podmieniane na bieżące z YouTube.
// Film bez `img` bierze miniaturę z YouTube. `quote` to dosłowny fragment opinii z translations.js.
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

// --- WYRÓŻNIONY FILM (scena "feed") ---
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
// `groups`: filmy z podziałem na kanały (Toniki ma dwa), od najczęściej oglądanych. Pierwsze trzy miniatury wystają z teczki.
// `quote`: dosłowny fragment opinii z translations.js.
// `colors`: przód teczki u góry, przód u dołu i tył u góry, tył u dołu.
const [black, toniki, tonikiRivals] = channels;

export const creators = [
  {
    id: 'black',
    client: clients[0],
    quote: black.quote,
    colors: ['#ff3f50', '#f8182e', '#c90c20'],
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
      },
    ],
  },
  {
    id: 'toniki',
    client: clients[1],
    quote: tonikiRivals.quote,
    colors: ['#ffb975', '#f39345', '#cf6d22'],
    groups: [
      { channel: toniki, videos: toniki.videos },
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
      },
    ],
  },
  {
    id: 'starwraith',
    client: clients[2],
    quote: {
      es: "Trabajar con este equipo de miniaturas es, sin exagerar, una de las mejores decisiones que he tomado como creador de contenido.",
      en: "Working with this thumbnail team is, without exaggeration, one of the best decisions I've made as a content creator.",
      pl: "Współpraca z tym zespołem od miniatur to bez przesady jedna z najlepszych decyzji, jakie podjąłem jako twórca.",
    },
    colors: ['#544a46', '#332c29', '#1a1614'],
    // Tymczasowo miniatury z portfolio: linki do filmów dośle Kuba
    groups: [
      {
        channel: clients[2],
        videos: ['valorant-15', 'valorant-03', 'valorant-36', 'valorant-47'].map((id) => ({ img: byId[id].src, widths: [640, 960] })),
      },
    ],
  },
];

export const creatorVideos = (creator) => creator.groups.flatMap((group) => group.videos);
