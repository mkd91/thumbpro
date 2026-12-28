// Nisze w portfolio: nazwy zakładek, adresy i teksty ich stron w trzech językach. Kolejność = kolejność zakładek.
// Klucze muszą zgadzać się z `galleries` w data.js (tam są miniatury każdej niszy). Gaming dzieli się jeszcze na gry (games.js).
// Zakładkę i stronę ma każda nisza, w której jest choć jedna miniatura (`NICHES` w data.js).
// `title` to dwie części nagłówka, `highlight` jest w nim wyróżnione (jak "click" na stronie głównej).
export const niches = {
  business: {
    name: { es: "Finanzas", en: "Finance", pl: "Finanse" },
    slug: { es: "miniaturas-finanzas", en: "finance-thumbnails", pl: "miniatury-finanse" },
    es: {
      title: ["Miniaturas", "de"],
      highlight: "finanzas",
      desc: "Inversión, negocios, ecommerce y economía.",
      link: "Miniaturas de finanzas",
      alt: "Miniatura de YouTube de finanzas",
      meta: {
        title: "Miniaturas de finanzas y negocios para YouTube | ThumbPro+",
        description: "Miniaturas de YouTube para canales de finanzas, inversión, negocios, ecommerce y emprendimiento. Entrega en 24–48 h y revisiones incluidas. 5 por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura para un canal de finanzas?",
    },
    en: {
      title: ["Thumbnails", "for"],
      highlight: "finance",
      desc: "Investing, business, ecommerce and the economy.",
      link: "Finance thumbnails",
      alt: "Finance YouTube thumbnail",
      meta: {
        title: "Finance & Business Thumbnail Designer | ThumbPro+",
        description: "Custom YouTube thumbnails for finance, investing, business, ecommerce and startup channels. 24–48h delivery, revisions included. 5 for $175.",
      },
      price: "How much does a finance thumbnail cost?",
    },
    pl: {
      title: ["Miniatury", "o"],
      highlight: "finansach",
      desc: "Inwestowanie, biznes, e-commerce i gospodarka.",
      link: "Miniatury o finansach",
      alt: "Miniatura na YouTube o finansach",
      meta: {
        title: "Miniatury o finansach i biznesie na YouTube | ThumbPro+",
        description: "Miniatury na YouTube dla kanałów o finansach, inwestowaniu, biznesie i e-commerce. Realizacja w 24–48 h, poprawki w cenie. 5 za 650 zł.",
      },
      price: "Ile kosztuje miniatura dla kanału o finansach?",
    },
  },

  tech: {
    name: { es: "Tech & AI", en: "Tech & AI", pl: "Tech i AI" },
    slug: { es: "miniaturas-tecnologia", en: "tech-ai-thumbnails", pl: "miniatury-technologia" },
    es: {
      title: ["Miniaturas", "de"],
      highlight: "tech & AI",
      desc: "Inteligencia artificial, gadgets, software y programación.",
      link: "Miniaturas de tech & AI",
      alt: "Miniatura de YouTube de tecnología",
      meta: {
        title: "Miniaturas de tecnología e IA para YouTube | ThumbPro+",
        description: "Miniaturas de YouTube para canales de tecnología, inteligencia artificial, gadgets y programación. Entrega en 24–48 h y revisiones incluidas. 5 por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura para un canal de tecnología?",
    },
    en: {
      title: ["Thumbnails", "for"],
      highlight: "tech & AI",
      desc: "Artificial intelligence, gadgets, software and coding.",
      link: "Tech & AI thumbnails",
      alt: "Tech YouTube thumbnail",
      meta: {
        title: "Tech & AI Thumbnail Designer for YouTube | ThumbPro+",
        description: "Custom YouTube thumbnails for tech, AI, gadget, software and coding channels. 24–48h delivery, revisions included. 5 for $175.",
      },
      price: "How much does a tech thumbnail cost?",
    },
    pl: {
      title: ["Miniatury", ""],
      highlight: "technologiczne",
      desc: "Sztuczna inteligencja, gadżety, aplikacje i programowanie.",
      link: "Miniatury technologiczne",
      alt: "Miniatura na YouTube o technologii",
      meta: {
        title: "Miniatury o technologii i AI na YouTube | ThumbPro+",
        description: "Miniatury na YouTube dla kanałów o technologii, AI, gadżetach i programowaniu. Realizacja w 24–48 h, poprawki w cenie. 5 za 650 zł.",
      },
      price: "Ile kosztuje miniatura dla kanału o technologii?",
    },
  },

  health: {
    name: { es: "Salud", en: "Health", pl: "Zdrowie" },
    slug: { es: "miniaturas-salud", en: "health-thumbnails", pl: "miniatury-zdrowie" },
    es: {
      title: ["Miniaturas", "de"],
      highlight: "salud",
      desc: "Nutrición, entrenamiento, descanso y salud mental.",
      link: "Miniaturas de salud",
      alt: "Miniatura de YouTube de salud",
      meta: {
        title: "Miniaturas de salud y bienestar para YouTube | ThumbPro+",
        description: "Miniaturas de YouTube para canales de salud, nutrición, entrenamiento, deporte y bienestar. Entrega en 24–48 h y revisiones incluidas. 5 por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura para un canal de salud?",
    },
    en: {
      title: ["Thumbnails", "for"],
      highlight: "health",
      desc: "Nutrition, training, sleep and mental health.",
      link: "Health thumbnails",
      alt: "Health YouTube thumbnail",
      meta: {
        title: "Health & Wellness Thumbnail Designer | ThumbPro+",
        description: "Custom YouTube thumbnails for health, nutrition, fitness, sports and wellness channels. 24–48h delivery, revisions included. 5 for $175.",
      },
      price: "How much does a health thumbnail cost?",
    },
    pl: {
      title: ["Miniatury", "o"],
      highlight: "zdrowiu",
      desc: "Odżywianie, trening, sen i zdrowie psychiczne.",
      link: "Miniatury o zdrowiu",
      alt: "Miniatura na YouTube o zdrowiu",
      meta: {
        title: "Miniatury o zdrowiu i fitnessie na YouTube | ThumbPro+",
        description: "Miniatury na YouTube dla kanałów o zdrowiu, odżywianiu, treningu i sporcie. Realizacja w 24–48 h, poprawki w cenie. 5 miniatur za 650 zł.",
      },
      price: "Ile kosztuje miniatura dla kanału o zdrowiu?",
    },
  },

  entertainment: {
    name: { es: "Entretenimiento", en: "Entertainment", pl: "Rozrywka" },
    slug: { es: "miniaturas-entretenimiento", en: "entertainment-thumbnails", pl: "miniatury-rozrywka" },
    es: {
      title: ["Miniaturas", "de"],
      highlight: "entretenimiento",
      desc: "Series, animación, cartas, retos y humor.",
      link: "Miniaturas de entretenimiento",
      alt: "Miniatura de YouTube de entretenimiento",
      meta: {
        title: "Miniaturas de entretenimiento para YouTube | ThumbPro+",
        description: "Miniaturas de YouTube para canales de entretenimiento: series, animación, cartas, retos y humor. Entrega en 24–48 h y revisiones incluidas. 5 por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura para un canal de entretenimiento?",
    },
    en: {
      title: ["Thumbnails", "for"],
      highlight: "entertainment",
      desc: "Series, animation, card games, challenges and comedy.",
      link: "Entertainment thumbnails",
      alt: "Entertainment YouTube thumbnail",
      meta: {
        title: "Entertainment Thumbnail Designer for YouTube | ThumbPro+",
        description: "Custom YouTube thumbnails for entertainment channels: series, animation, card games, challenges and comedy. 24–48h delivery. 5 for $175.",
      },
      price: "How much does an entertainment thumbnail cost?",
    },
    pl: {
      title: ["Miniatury", ""],
      highlight: "rozrywkowe",
      desc: "Seriale, animacje, karcianki, wyzwania i humor.",
      link: "Miniatury rozrywkowe",
      alt: "Miniatura rozrywkowa na YouTube",
      meta: {
        title: "Miniatury rozrywkowe na YouTube | ThumbPro+",
        description: "Miniatury na YouTube dla kanałów rozrywkowych: seriale, animacje, karcianki, wyzwania i humor. Realizacja w 24–48 h. 5 miniatur za 650 zł.",
      },
      price: "Ile kosztuje miniatura dla kanału rozrywkowego?",
    },
  },

  lifestyle: {
    name: { es: "Lifestyle", en: "Lifestyle", pl: "Lifestyle" },
    slug: { es: "miniaturas-lifestyle", en: "lifestyle-thumbnails", pl: "miniatury-lifestyle" },
    es: {
      title: ["Miniaturas", "de"],
      highlight: "lifestyle",
      desc: "Moda, casa, coches, lujo y rutinas, a partir de tus fotos.",
      link: "Miniaturas de lifestyle",
      alt: "Miniatura de YouTube de lifestyle",
      meta: {
        title: "Miniaturas de lifestyle para YouTube | ThumbPro+",
        description: "Miniaturas de YouTube para canales de lifestyle: moda, casa, coches, lujo y rutinas, a partir de tus fotos. Entrega en 24–48 h y revisiones incluidas. 5 por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura para un canal de lifestyle?",
    },
    en: {
      title: ["Thumbnails", "for"],
      highlight: "lifestyle",
      desc: "Fashion, home, cars, luxury and routines, built from your photos.",
      link: "Lifestyle thumbnails",
      alt: "Lifestyle YouTube thumbnail",
      meta: {
        title: "Lifestyle Thumbnail Designer for YouTube | ThumbPro+",
        description: "Custom YouTube thumbnails for lifestyle channels: fashion, home, cars, luxury and routines, built from your photos. 24–48h delivery. 5 for $175.",
      },
      price: "How much does a lifestyle thumbnail cost?",
    },
    pl: {
      title: ["Miniatury", ""],
      highlight: "lifestylowe",
      desc: "Moda, dom, samochody, luksus i codzienność, na podstawie Twoich zdjęć.",
      link: "Miniatury lifestylowe",
      alt: "Miniatura lifestylowa na YouTube",
      meta: {
        title: "Miniatury lifestylowe na YouTube | ThumbPro+",
        description: "Miniatury na YouTube dla kanałów lifestylowych: moda, dom, samochody i luksus, na podstawie Twoich zdjęć. Realizacja w 24–48 h. 5 miniatur za 650 zł.",
      },
      price: "Ile kosztuje miniatura lifestylowa?",
    },
  },

  vlog: {
    name: { es: "Vlogs", en: "Vlogs", pl: "Vlogi" },
    slug: { es: "miniaturas-vlogs", en: "vlog-thumbnails", pl: "miniatury-vlogi" },
    es: {
      title: ["Miniaturas", "para"],
      highlight: "vlogs",
      desc: "Viajes, comida, eventos y retos, a partir de tus fotos.",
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
      link: "Miniatury do vlogów",
      alt: "Miniatura na YouTube do vloga",
      meta: {
        title: "Miniatury do vlogów na YouTube | ThumbPro+",
        description: "Miniatury do vlogów na YouTube: podróże, jedzenie, wydarzenia i wyzwania, na podstawie Twoich zdjęć. Realizacja w 24–48 h. 5 miniatur za 650 zł.",
      },
      price: "Ile kosztuje miniatura do vloga?",
    },
  },

  education: {
    name: { es: "Educación", en: "Education", pl: "Edukacja" },
    slug: { es: "miniaturas-educacion", en: "education-thumbnails", pl: "miniatury-edukacja" },
    es: {
      title: ["Miniaturas", "de"],
      highlight: "educación",
      desc: "Historia, ciencia, idiomas y tutoriales.",
      link: "Miniaturas de educación",
      alt: "Miniatura de YouTube de educación",
      meta: {
        title: "Miniaturas de educación para YouTube | ThumbPro+",
        description: "Miniaturas de YouTube para canales de educación, historia, ciencia, idiomas y tutoriales. Entrega en 24–48 h y revisiones incluidas. 5 por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura para un canal educativo?",
    },
    en: {
      title: ["Thumbnails", "for"],
      highlight: "education",
      desc: "History, science, languages and tutorials.",
      link: "Education thumbnails",
      alt: "Education YouTube thumbnail",
      meta: {
        title: "Education Thumbnail Designer for YouTube | ThumbPro+",
        description: "Custom YouTube thumbnails for education, history, science, language and tutorial channels. 24–48h delivery, revisions included. 5 for $175.",
      },
      price: "How much does an education thumbnail cost?",
    },
    pl: {
      title: ["Miniatury", ""],
      highlight: "edukacyjne",
      desc: "Historia, nauka, języki i poradniki.",
      link: "Miniatury edukacyjne",
      alt: "Miniatura na YouTube: edukacja",
      meta: {
        title: "Miniatury edukacyjne na YouTube | ThumbPro+",
        description: "Miniatury na YouTube dla kanałów edukacyjnych: historia, nauka, języki i poradniki. Realizacja w 24–48 h, poprawki w cenie. 5 miniatur za 650 zł.",
      },
      price: "Ile kosztuje miniatura dla kanału edukacyjnego?",
    },
  },

  news: {
    name: { es: "Noticias", en: "News", pl: "Newsy" },
    slug: { es: "miniaturas-noticias", en: "news-thumbnails", pl: "miniatury-newsy" },
    es: {
      title: ["Miniaturas", "de"],
      highlight: "noticias",
      desc: "Actualidad, política, entrevistas y opinión.",
      link: "Miniaturas de noticias",
      alt: "Miniatura de YouTube de noticias",
      meta: {
        title: "Miniaturas de noticias y política para YouTube | ThumbPro+",
        description: "Miniaturas de YouTube para canales de actualidad, política, análisis, entrevistas y opinión. Entrega en 24–48 h y revisiones incluidas. 5 por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura para un canal de noticias?",
    },
    en: {
      title: ["Thumbnails", "for"],
      highlight: "news",
      desc: "Current affairs, politics, interviews and commentary.",
      link: "News thumbnails",
      alt: "News YouTube thumbnail",
      meta: {
        title: "News & Politics Thumbnail Designer | ThumbPro+",
        description: "Custom YouTube thumbnails for news, politics, analysis, interview and commentary channels. 24–48h delivery, revisions included. 5 for $175.",
      },
      price: "How much does a news thumbnail cost?",
    },
    pl: {
      title: ["Miniatury", "o"],
      highlight: "newsach",
      desc: "Aktualności, polityka, wywiady i komentarze.",
      link: "Miniatury o newsach",
      alt: "Miniatura na YouTube o newsach",
      meta: {
        title: "Miniatury o newsach i polityce na YouTube | ThumbPro+",
        description: "Miniatury na YouTube dla kanałów o newsach i polityce: analizy, wywiady i komentarze. Realizacja w 24–48 h, poprawki w cenie. 5 za 650 zł.",
      },
      price: "Ile kosztuje miniatura dla kanału o newsach?",
    },
  },

  gaming: {
    name: { es: "Gaming", en: "Gaming", pl: "Gaming" },
    slug: { es: "miniaturas-gaming", en: "gaming-thumbnails", pl: "miniatury-gaming" },
    es: {
      title: ["Miniaturas", "de"],
      highlight: "gaming",
      desc: "Guías, retos, tier lists y parches, juegues a lo que juegues.",
      link: "Miniaturas de gaming",
      alt: "Miniatura de YouTube de gaming",
      meta: {
        title: "Miniaturas de gaming para YouTube | ThumbPro+",
        description: "Miniaturas de gaming para YouTube: Valorant, Overwatch 2, Marvel Rivals, Deadlock, CS2 o el juego que sea. Entrega en 24–48 h. 5 miniaturas por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura de gaming?",
    },
    en: {
      title: ["Thumbnails", "for"],
      highlight: "gaming",
      desc: "Guides, challenges, tier lists and patches, whatever you play.",
      link: "Gaming thumbnails",
      alt: "Gaming YouTube thumbnail",
      meta: {
        title: "Gaming Thumbnail Designer for YouTube | ThumbPro+",
        description: "Custom gaming thumbnails for YouTube: Valorant, Overwatch 2, Marvel Rivals, Deadlock, CS2 or any other game. 24–48h delivery. 5 for $175.",
      },
      price: "How much does a gaming thumbnail cost?",
    },
    pl: {
      title: ["Miniatury", ""],
      highlight: "gamingowe",
      desc: "Poradniki, wyzwania, tier listy i patche, w cokolwiek grasz.",
      link: "Miniatury gamingowe",
      alt: "Miniatura gamingowa na YouTube",
      meta: {
        title: "Miniatury gamingowe na YouTube | ThumbPro+",
        description: "Miniatury gamingowe na YouTube: Valorant, Overwatch 2, Marvel Rivals, Deadlock, CS2 i każda inna gra. Realizacja w 24–48 h. 5 miniatur za 650 zł.",
      },
      price: "Ile kosztuje miniatura gamingowa?",
    },
  },
};
