import { miniatur } from '../lib/plural';

// Strony gier: adresy, nagłówki, opisy dla Google i pytania w trzech językach.
// Klucze muszą zgadzać się z `galleries` i `channels` w data.js. Kolejność = kolejność w menu na stronie.
// `title` to dwie części nagłówka, `highlight` trafia na pomarańczowe tło (jak "click" na stronie głównej).
// `insight` pojawia się w pytaniach tylko tam, gdzie mamy filmy z wynikami.
export const games = {
  valorant: {
    name: { es: "Valorant", en: "Valorant", pl: "Valorant" },
    slug: { es: "miniaturas-valorant", en: "valorant-thumbnails", pl: "miniatury-valorant" },
    es: {
      title: ["Miniaturas", "de"],
      highlight: "Valorant",
      desc: "Radiantes contra bronces, guías, cheaters y retos con streamers.",
      gallery: (n) => `${n} miniaturas de Valorant`,
      link: "Miniaturas de Valorant",
      alt: "Miniatura de YouTube de Valorant",
      meta: {
        title: "Miniaturas de Valorant para YouTube | ThumbPro+",
        description: "Miniaturas de Valorant para YouTube, como las de Black Valorant en Español, con vídeos de hasta 1,2 M de visitas. Entrega en 24–48 h. 5 por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura de Valorant?",
      insight: {
        q: "¿Qué tienen en común las que mejor han funcionado?",
        a: "El rango se entiende de un vistazo. Las tres de Black que ves arriba cuentan la historia con iconos: dos radiantes contra cinco bronces, un Iso radiante contra cinco hierros y el mismo disparo en tres rangos distintos.",
      },
    },
    en: {
      title: ["Thumbnails", "for"],
      highlight: "Valorant",
      desc: "Radiants vs Bronzes, guides, cheater hunts and streamer challenges.",
      gallery: (n) => `${n} Valorant thumbnails`,
      link: "Valorant thumbnails",
      alt: "Valorant YouTube thumbnail",
      meta: {
        title: "Valorant Thumbnail Designer for YouTube | ThumbPro+",
        description: "Custom Valorant thumbnails for YouTube, like the ones for Black Valorant en Español, with videos up to 1.2M views. 24–48h delivery. 5 for $175.",
      },
      price: "How much does a Valorant thumbnail cost?",
      insight: {
        q: "What do the best-performing ones have in common?",
        a: "You get the rank at a glance. The three for Black above tell the story with icons: two Radiants against five Bronzes, one Radiant Iso against five Irons, and the same shot at three different ranks.",
      },
    },
    pl: {
      title: ["Miniatury", "do"],
      highlight: "Valoranta",
      desc: "Radianci kontra brązy, poradniki, cheaterzy i wyzwania ze streamerami.",
      gallery: (n) => `${n} ${miniatur(n)} do Valoranta`,
      link: "Miniatury do Valoranta",
      alt: "Miniatura na YouTube do Valoranta",
      meta: {
        title: "Miniatury do Valoranta na YouTube | ThumbPro+",
        description: "Miniatury do Valoranta na YouTube, takie jak dla Black Valorant en Español (do 1,2 mln wyświetleń). Realizacja w 24–48 h. 5 za 650 zł.",
      },
      price: "Ile kosztuje miniatura do Valoranta?",
      insight: {
        q: "Co łączy te, które poszły najlepiej?",
        a: "Rangę widać od razu. Trzy miniatury dla Blacka u góry opowiadają historię samymi ikonami: dwóch radiantów kontra pięć brązów, jeden Iso radiant kontra pięć żelaz i ten sam strzał na trzech różnych rangach.",
      },
    },
  },

  'overwatch-2': {
    name: { es: "Overwatch 2", en: "Overwatch 2", pl: "Overwatch 2" },
    slug: { es: "miniaturas-overwatch-2", en: "overwatch-2-thumbnails", pl: "miniatury-overwatch-2" },
    es: {
      title: ["Miniaturas", "de"],
      highlight: "Overwatch 2",
      desc: "Tier lists, guías de héroes, parches y cheaters.",
      gallery: (n) => `${n} miniaturas de Overwatch 2`,
      link: "Miniaturas de Overwatch 2",
      alt: "Miniatura de YouTube de Overwatch 2",
      meta: {
        title: "Miniaturas de Overwatch 2 para YouTube | ThumbPro+",
        description: "Miniaturas de Overwatch 2 para YouTube, como las de Toniki, con vídeos de hasta 554 K visitas. Entrega en 24–48 h y revisiones incluidas. 5 por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura de Overwatch 2?",
      insight: {
        q: "¿Qué tienen en común las que mejor han funcionado?",
        a: "Un solo héroe, una emoción clara y muy poco texto. En las tres de Toniki que ves arriba: Tracer agotada, Venture llorando y Ashe juzgando tu puntería.",
      },
    },
    en: {
      title: ["Thumbnails", "for"],
      highlight: "Overwatch 2",
      desc: "Tier lists, hero guides, patches and cheaters.",
      gallery: (n) => `${n} Overwatch 2 thumbnails`,
      link: "Overwatch 2 thumbnails",
      alt: "Overwatch 2 YouTube thumbnail",
      meta: {
        title: "Overwatch 2 Thumbnail Designer for YouTube | ThumbPro+",
        description: "Custom Overwatch 2 thumbnails for YouTube, like the ones for Toniki, with videos up to 554K views. 24–48h delivery, revisions included. 5 for $175.",
      },
      price: "How much does an Overwatch 2 thumbnail cost?",
      insight: {
        q: "What do the best-performing ones have in common?",
        a: "One hero, one clear emotion and very little text. In the three for Toniki above: an exhausted Tracer, a crying Venture and Ashe judging your aim.",
      },
    },
    pl: {
      title: ["Miniatury", "do"],
      highlight: "Overwatcha 2",
      desc: "Tier listy, poradniki do bohaterów, patche i cheaterzy.",
      gallery: (n) => `${n} ${miniatur(n)} do Overwatcha 2`,
      link: "Miniatury do Overwatcha 2",
      alt: "Miniatura na YouTube do Overwatcha 2",
      meta: {
        title: "Miniatury do Overwatcha 2 na YouTube | ThumbPro+",
        description: "Miniatury do Overwatcha 2 na YouTube, takie jak dla Tonikiego (do 554 tys. wyświetleń). Realizacja w 24–48 h, poprawki w cenie. 5 za 650 zł.",
      },
      price: "Ile kosztuje miniatura do Overwatcha 2?",
      insight: {
        q: "Co łączy te, które poszły najlepiej?",
        a: "Jeden bohater, jedna wyraźna emocja i bardzo mało tekstu. Na trzech miniaturach dla Tonikiego u góry: wykończona Tracer, płacząca Venture i Ashe, która ocenia Twojego aima.",
      },
    },
  },

  'marvel-rivals': {
    name: { es: "Marvel Rivals", en: "Marvel Rivals", pl: "Marvel Rivals" },
    slug: { es: "miniaturas-marvel-rivals", en: "marvel-rivals-thumbnails", pl: "miniatury-marvel-rivals" },
    es: {
      title: ["Miniaturas", "de"],
      highlight: "Marvel Rivals",
      desc: "Héroes nuevos, tier lists, pases de batalla y subidas a Celestial.",
      gallery: (n) => `${n} miniaturas de Marvel Rivals`,
      link: "Miniaturas de Marvel Rivals",
      alt: "Miniatura de YouTube de Marvel Rivals",
      meta: {
        title: "Miniaturas de Marvel Rivals para YouTube | ThumbPro+",
        description: "Miniaturas de Marvel Rivals para YouTube, como las de Toniki, con vídeos de hasta 349 K visitas. Entrega en 24–48 h y revisiones incluidas. 5 por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura de Marvel Rivals?",
      insight: {
        q: "¿Qué tienen en común las que mejor han funcionado?",
        a: "La cara de Toniki está en las tres y nunca igual: presentando a los 33 héroes, convertido en Nightcrawler y con la libreta en la mano.",
      },
    },
    en: {
      title: ["Thumbnails", "for"],
      highlight: "Marvel Rivals",
      desc: "New heroes, tier lists, battle passes and climbs to Celestial.",
      gallery: (n) => `${n} Marvel Rivals thumbnails`,
      link: "Marvel Rivals thumbnails",
      alt: "Marvel Rivals YouTube thumbnail",
      meta: {
        title: "Marvel Rivals Thumbnail Designer for YouTube | ThumbPro+",
        description: "Custom Marvel Rivals thumbnails for YouTube, like the ones for Toniki, with videos up to 349K views. 24–48h delivery, revisions included. 5 for $175.",
      },
      price: "How much does a Marvel Rivals thumbnail cost?",
      insight: {
        q: "What do the best-performing ones have in common?",
        a: "Toniki's face is in all three, never the same way: introducing the 33 heroes, turned into Nightcrawler and holding up his notebook.",
      },
    },
    pl: {
      title: ["Miniatury", "do"],
      highlight: "Marvel Rivals",
      desc: "Nowi bohaterowie, tier listy, karnety bojowe i droga do Celestiala.",
      gallery: (n) => `${n} ${miniatur(n)} do Marvel Rivals`,
      link: "Miniatury do Marvel Rivals",
      alt: "Miniatura na YouTube do Marvel Rivals",
      meta: {
        title: "Miniatury do Marvel Rivals na YouTube | ThumbPro+",
        description: "Miniatury do Marvel Rivals na YouTube, takie jak dla Tonikiego (do 349 tys. wyświetleń). Realizacja w 24–48 h. 5 za 650 zł.",
      },
      price: "Ile kosztuje miniatura do Marvel Rivals?",
      insight: {
        q: "Co łączy te, które poszły najlepiej?",
        a: "Na wszystkich trzech jest twarz Tonikiego, za każdym razem inaczej: przedstawia 33 bohaterów, zmienia się w Nightcrawlera i pokazuje notes.",
      },
    },
  },

  deadlock: {
    name: { es: "Deadlock", en: "Deadlock", pl: "Deadlock" },
    slug: { es: "miniaturas-deadlock", en: "deadlock-thumbnails", pl: "miniatury-deadlock" },
    es: {
      title: ["Miniaturas", "de"],
      highlight: "Deadlock",
      desc: "Tier lists, guías para empezar, parches y coaching.",
      gallery: (n) => `${n} miniaturas de Deadlock`,
      link: "Miniaturas de Deadlock",
      alt: "Miniatura de YouTube de Deadlock",
      meta: {
        title: "Miniaturas de Deadlock para YouTube | ThumbPro+",
        description: "Miniaturas de Deadlock para YouTube: tier lists, guías para empezar, parches y coaching. Entrega en 24–48 h y revisiones incluidas. 5 por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura de Deadlock?",
    },
    en: {
      title: ["Thumbnails", "for"],
      highlight: "Deadlock",
      desc: "Tier lists, beginner guides, patches and coaching.",
      gallery: (n) => `${n} Deadlock thumbnails`,
      link: "Deadlock thumbnails",
      alt: "Deadlock YouTube thumbnail",
      meta: {
        title: "Deadlock Thumbnail Designer for YouTube | ThumbPro+",
        description: "Custom Deadlock thumbnails for YouTube: tier lists, beginner guides, patches and coaching. 24–48h delivery, revisions included. 5 thumbnails for $175.",
      },
      price: "How much does a Deadlock thumbnail cost?",
    },
    pl: {
      title: ["Miniatury", "do"],
      highlight: "Deadlocka",
      desc: "Tier listy, poradniki dla początkujących, patche i coaching.",
      gallery: (n) => `${n} ${miniatur(n)} do Deadlocka`,
      link: "Miniatury do Deadlocka",
      alt: "Miniatura na YouTube do Deadlocka",
      meta: {
        title: "Miniatury do Deadlocka na YouTube | ThumbPro+",
        description: "Miniatury do Deadlocka na YouTube: tier listy, poradniki dla początkujących, patche i coaching. Realizacja w 24–48 h. 5 miniatur za 650 zł.",
      },
      price: "Ile kosztuje miniatura do Deadlocka?",
    },
  },

  cs2: {
    name: { es: "CS2", en: "CS2", pl: "CS2" },
    slug: { es: "miniaturas-cs2", en: "cs2-thumbnails", pl: "miniatury-cs2" },
    es: {
      title: ["Miniaturas", "de"],
      highlight: "CS2",
      desc: "Aperturas de cajas, skins y jugadas de pros.",
      gallery: (n) => `${n} miniaturas de CS2`,
      link: "Miniaturas de CS2",
      alt: "Miniatura de YouTube de CS2",
      meta: {
        title: "Miniaturas de CS2 para YouTube | ThumbPro+",
        description: "Miniaturas de CS2 para YouTube: aperturas de cajas, skins y jugadas de pros. Entrega en 24–48 h y revisiones incluidas. 5 miniaturas por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura de CS2?",
    },
    en: {
      title: ["Thumbnails", "for"],
      highlight: "CS2",
      desc: "Case openings, skins and pro plays.",
      gallery: (n) => `${n} CS2 thumbnails`,
      link: "CS2 thumbnails",
      alt: "CS2 YouTube thumbnail",
      meta: {
        title: "CS2 Thumbnail Designer for YouTube | ThumbPro+",
        description: "Custom CS2 thumbnails for YouTube: case openings, skins and pro plays. 24–48h delivery, revisions included. 5 thumbnails for $175.",
      },
      price: "How much does a CS2 thumbnail cost?",
    },
    pl: {
      title: ["Miniatury", "do"],
      highlight: "CS2",
      desc: "Otwieranie skrzynek, skiny i akcje zawodowców.",
      gallery: (n) => `${n} ${miniatur(n)} do CS2`,
      link: "Miniatury do CS2",
      alt: "Miniatura na YouTube do CS2",
      meta: {
        title: "Miniatury do CS2 na YouTube | ThumbPro+",
        description: "Miniatury do CS2 na YouTube: otwieranie skrzynek, skiny i akcje zawodowców. Realizacja w 24–48 h, poprawki w cenie. 5 miniatur za 650 zł.",
      },
      price: "Ile kosztuje miniatura do CS2?",
    },
  },

  vlogs: {
    name: { es: "Vlogs", en: "Vlogs", pl: "Vlogi" },
    slug: { es: "miniaturas-vlogs", en: "vlog-thumbnails", pl: "miniatury-vlogi" },
    es: {
      title: ["Miniaturas", "para"],
      highlight: "vlogs",
      desc: "Viajes, comida, eventos y retos, a partir de tus fotos.",
      gallery: (n) => `${n} miniaturas de vlogs`,
      link: "Miniaturas para vlogs",
      alt: "Miniatura de YouTube para un vlog",
      meta: {
        title: "Miniaturas para vlogs de YouTube | ThumbPro+",
        description: "Miniaturas para vlogs de YouTube: viajes, comida, eventos y retos, a partir de tus fotos. Entrega en 24–48 h y revisiones incluidas. 5 por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura para un vlog?",
    },
    en: {
      title: ["Thumbnails", "for"],
      highlight: "vlogs",
      desc: "Travel, food, events and challenges, built from your photos.",
      gallery: (n) => `${n} vlog thumbnails`,
      link: "Vlog thumbnails",
      alt: "Vlog YouTube thumbnail",
      meta: {
        title: "Vlog Thumbnail Designer for YouTube | ThumbPro+",
        description: "Custom vlog thumbnails for YouTube: travel, food, events and challenges, built from your photos. 24–48h delivery, revisions included. 5 for $175.",
      },
      price: "How much does a vlog thumbnail cost?",
    },
    pl: {
      title: ["Miniatury", "do"],
      highlight: "vlogów",
      desc: "Podróże, jedzenie, wydarzenia i wyzwania, na podstawie Twoich zdjęć.",
      gallery: (n) => `${n} ${miniatur(n)} do vlogów`,
      link: "Miniatury do vlogów",
      alt: "Miniatura na YouTube do vloga",
      meta: {
        title: "Miniatury do vlogów na YouTube | ThumbPro+",
        description: "Miniatury do vlogów na YouTube: podróże, jedzenie, wydarzenia i wyzwania, na podstawie Twoich zdjęć. Realizacja w 24–48 h. 5 miniatur za 650 zł.",
      },
      price: "Ile kosztuje miniatura do vloga?",
    },
  },
};

export const GAMES = Object.keys(games);
