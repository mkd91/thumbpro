// Nisze w portfolio: nazwy zakładek, adresy i teksty ich stron w trzech językach. Kolejność = kolejność zakładek.
// Klucze muszą zgadzać się z `galleries` w data.js (tam są miniatury każdej niszy). Gaming dzieli się jeszcze na gry (games.js).
// Nisza pojawia się na stronie sama, gdy ma co najmniej trzy miniatury (`visibleNiches` w data.js).
// `title` to dwie części nagłówka, `highlight` jest w nim wyróżnione (jak "click" na stronie głównej).
export const niches = {
  business: {
    name: { es: "Negocios y finanzas", en: "Business & finance", pl: "Biznes i finanse" },
    slug: { es: "miniaturas-negocios-finanzas", en: "business-finance-thumbnails", pl: "miniatury-biznes-finanse" },
    es: {
      title: ["Miniaturas de", "negocios y"],
      highlight: "finanzas",
      desc: "Inversión, emprendimiento, ecommerce y economía.",
      link: "Miniaturas de negocios y finanzas",
      alt: "Miniatura de YouTube de negocios y finanzas",
      meta: {
        title: "Miniaturas de negocios y finanzas para YouTube | ThumbPro+",
        description: "Miniaturas de YouTube para canales de negocios, finanzas, inversión, ecommerce y emprendimiento. Entrega en 24–48 h y revisiones incluidas. 5 por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura para un canal de finanzas?",
    },
    en: {
      title: ["Thumbnails for", "business &"],
      highlight: "finance",
      desc: "Investing, entrepreneurship, ecommerce and the economy.",
      link: "Business & finance thumbnails",
      alt: "Business and finance YouTube thumbnail",
      meta: {
        title: "Business & Finance Thumbnail Designer | ThumbPro+",
        description: "Custom YouTube thumbnails for business, finance, investing, ecommerce and startup channels. 24–48h delivery, revisions included. 5 for $175.",
      },
      price: "How much does a finance thumbnail cost?",
    },
    pl: {
      title: ["Miniatury do filmów", "o biznesie i"],
      highlight: "finansach",
      desc: "Inwestowanie, przedsiębiorczość, e-commerce i gospodarka.",
      link: "Miniatury o biznesie i finansach",
      alt: "Miniatura na YouTube o biznesie i finansach",
      meta: {
        title: "Miniatury o biznesie i finansach na YouTube | ThumbPro+",
        description: "Miniatury na YouTube dla kanałów o biznesie, finansach, inwestowaniu i e-commerce. Realizacja w 24–48 h, poprawki w cenie. 5 za 650 zł.",
      },
      price: "Ile kosztuje miniatura dla kanału o finansach?",
    },
  },

  health: {
    name: { es: "Salud y bienestar", en: "Health & wellness", pl: "Zdrowie i fitness" },
    slug: { es: "miniaturas-salud-bienestar", en: "health-wellness-thumbnails", pl: "miniatury-zdrowie-fitness" },
    es: {
      title: ["Miniaturas de", "salud y"],
      highlight: "bienestar",
      desc: "Nutrición, entrenamiento, descanso y salud mental.",
      link: "Miniaturas de salud y bienestar",
      alt: "Miniatura de YouTube de salud y bienestar",
      meta: {
        title: "Miniaturas de salud y bienestar para YouTube | ThumbPro+",
        description: "Miniaturas de YouTube para canales de salud, nutrición, entrenamiento, deporte y bienestar. Entrega en 24–48 h y revisiones incluidas. 5 por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura para un canal de salud?",
    },
    en: {
      title: ["Thumbnails for", "health &"],
      highlight: "wellness",
      desc: "Nutrition, training, sleep and mental health.",
      link: "Health & wellness thumbnails",
      alt: "Health and wellness YouTube thumbnail",
      meta: {
        title: "Health & Wellness Thumbnail Designer | ThumbPro+",
        description: "Custom YouTube thumbnails for health, nutrition, fitness, sports and wellness channels. 24–48h delivery, revisions included. 5 for $175.",
      },
      price: "How much does a health thumbnail cost?",
    },
    pl: {
      title: ["Miniatury do filmów", "o zdrowiu i"],
      highlight: "fitnessie",
      desc: "Odżywianie, trening, sen i zdrowie psychiczne.",
      link: "Miniatury o zdrowiu i fitnessie",
      alt: "Miniatura na YouTube o zdrowiu i fitnessie",
      meta: {
        title: "Miniatury o zdrowiu i fitnessie na YouTube | ThumbPro+",
        description: "Miniatury na YouTube dla kanałów o zdrowiu, odżywianiu, treningu i sporcie. Realizacja w 24–48 h, poprawki w cenie. 5 miniatur za 650 zł.",
      },
      price: "Ile kosztuje miniatura dla kanału o zdrowiu?",
    },
  },

  entertainment: {
    name: { es: "Entretenimiento y lifestyle", en: "Entertainment & lifestyle", pl: "Rozrywka i lifestyle" },
    slug: { es: "miniaturas-entretenimiento-lifestyle", en: "entertainment-lifestyle-thumbnails", pl: "miniatury-rozrywka-lifestyle" },
    es: {
      title: ["Miniaturas de", "entretenimiento y"],
      highlight: "lifestyle",
      desc: "Viajes, comida, retos y vlogs, a partir de tus fotos.",
      link: "Miniaturas de entretenimiento y lifestyle",
      alt: "Miniatura de YouTube de entretenimiento y lifestyle",
      meta: {
        title: "Miniaturas de entretenimiento y lifestyle | ThumbPro+",
        description: "Miniaturas de YouTube para vlogs, viajes, comida, retos, lujo y lifestyle, a partir de tus fotos. Entrega en 24–48 h y revisiones incluidas. 5 por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura para un vlog?",
    },
    en: {
      title: ["Thumbnails for", "entertainment &"],
      highlight: "lifestyle",
      desc: "Travel, food, challenges and vlogs, built from your photos.",
      link: "Entertainment & lifestyle thumbnails",
      alt: "Entertainment and lifestyle YouTube thumbnail",
      meta: {
        title: "Entertainment & Lifestyle Thumbnail Designer | ThumbPro+",
        description: "Custom YouTube thumbnails for vlogs, travel, food, challenges, luxury and lifestyle, built from your photos. 24–48h delivery. 5 for $175.",
      },
      price: "How much does a vlog thumbnail cost?",
    },
    pl: {
      title: ["Miniatury do filmów", "rozrywkowych i"],
      highlight: "lifestylowych",
      desc: "Podróże, jedzenie, wyzwania i vlogi, na podstawie Twoich zdjęć.",
      link: "Miniatury: rozrywka i lifestyle",
      alt: "Miniatura na YouTube: rozrywka i lifestyle",
      meta: {
        title: "Miniatury na YouTube: rozrywka i lifestyle | ThumbPro+",
        description: "Miniatury na YouTube do vlogów, podróży, jedzenia, wyzwań i lifestyle'u, na podstawie Twoich zdjęć. Realizacja w 24–48 h. 5 miniatur za 650 zł.",
      },
      price: "Ile kosztuje miniatura do vloga?",
    },
  },

  education: {
    name: { es: "Educación y conocimiento", en: "Education", pl: "Edukacja i wiedza" },
    slug: { es: "miniaturas-educacion", en: "education-thumbnails", pl: "miniatury-edukacja" },
    es: {
      title: ["Miniaturas de", "educación y"],
      highlight: "conocimiento",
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
      title: ["Miniatury do", "filmów"],
      highlight: "edukacyjnych",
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
    name: { es: "Noticias y política", en: "News & politics", pl: "Wiadomości i polityka" },
    slug: { es: "miniaturas-noticias-politica", en: "news-politics-thumbnails", pl: "miniatury-wiadomosci-polityka" },
    es: {
      title: ["Miniaturas de", "noticias y"],
      highlight: "política",
      desc: "Actualidad, análisis, entrevistas y opinión.",
      link: "Miniaturas de noticias y política",
      alt: "Miniatura de YouTube de noticias y política",
      meta: {
        title: "Miniaturas de noticias y política para YouTube | ThumbPro+",
        description: "Miniaturas de YouTube para canales de actualidad, política, análisis, entrevistas y opinión. Entrega en 24–48 h y revisiones incluidas. 5 por 150 €.",
      },
      price: "¿Cuánto cuesta una miniatura para un canal de noticias?",
    },
    en: {
      title: ["Thumbnails for", "news &"],
      highlight: "politics",
      desc: "Current affairs, analysis, interviews and commentary.",
      link: "News & politics thumbnails",
      alt: "News and politics YouTube thumbnail",
      meta: {
        title: "News & Politics Thumbnail Designer | ThumbPro+",
        description: "Custom YouTube thumbnails for news, politics, analysis, interview and commentary channels. 24–48h delivery, revisions included. 5 for $175.",
      },
      price: "How much does a news thumbnail cost?",
    },
    pl: {
      title: ["Miniatury do filmów", "o newsach i"],
      highlight: "polityce",
      desc: "Aktualności, analizy, wywiady i komentarze.",
      link: "Miniatury o newsach i polityce",
      alt: "Miniatura na YouTube o newsach i polityce",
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
