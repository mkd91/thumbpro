// Teksty strony w trzech językach. Między liczbą a jednostką (24–48 h, 650 zł) jest twarda spacja, żeby się nie rozdzielały.
export const LANGUAGES = [
  { code: 'es', label: 'ES', name: 'Español', path: '/' },
  { code: 'en', label: 'EN', name: 'English', path: '/en' },
  { code: 'pl', label: 'PL', name: 'Polski', path: '/pl' },
];

export const translations = {
  // --- HISZPAŃSKI (ES) – język główny ---
  es: {
    meta: {
      // Tytuł do ok. 60 znaków, opis do ok. 155 – dłuższe Google ucina
      title: "Diseñador de miniaturas de YouTube para gaming | ThumbPro+",
      description: "Miniaturas de YouTube para Valorant, Overwatch 2, Marvel Rivals, CS2 y vlogs. Entrega en 24–48 h y revisiones incluidas. 5 miniaturas por 150 €.",
      service: "Diseño de miniaturas de YouTube"
    },
    nav: {
      work: "Trabajos",
      results: "Resultados",
      pricing: "Precios",
      faq: "FAQ",
      contact: "Pedir miniatura",
      langName: "Idioma",
      themeLight: "Modo claro",
      themeDark: "Modo oscuro"
    },
    hero: {
      title: ["Miniaturas", "que hacen"],
      highlight: "click",
      desc: "Diseño miniaturas de YouTube para creadores de Valorant, Overwatch 2, Marvel Rivals y vlogs. Diseños de alto impacto, entregas en 24–48 h y soporte para publicaciones de última hora.",
      btnPrimary: "Pedir miniatura",
      btnSecondary: "Ver trabajos",
      note: "todas estas las hice yo"
    },
    stats: {
      thumbnails: "miniaturas entregadas",
      clients: "creadores atendidos",
      years: "años diseñando",
      delivery: "plazo de entrega"
    },
    clients: {
      label: "Confían en mí"
    },
    feed: {
      eyebrow: "El feed",
      title: "En un feed lleno, gana la miniatura que se ve primero.",
      caseLabel: "Caso real",
      views: "visualizaciones",
      likes: "me gusta",
      live: "En directo desde YouTube",
      watch: "Ver el vídeo"
    },
    results: {
      eyebrow: "Más resultados",
      title: "Casos reales, números reales.",
      desc: "Las visualizaciones y los me gusta se actualizan desde YouTube. El CTR viene de YouTube Studio de cada canal.",
      channel: "Canal",
      views: "Visualizaciones",
      ctr: "CTR",
      likes: "Me gusta",
      watch: "Ver en YouTube"
    },
    portfolio: {
      eyebrow: "Trabajos",
      title: "Portfolio de miniaturas",
      alt: (game) => `Miniatura de YouTube de ${game}`,
      note: "solo las últimas…\n¡hay +5.000!",
      desc: "Una selección de las miniaturas más recientes, por juego.",
      filterAll: "Todo",
      loadMore: "Mostrar más",
      showing: "Mostrando",
      of: "de",
      open: "Ampliar",
      close: "Cerrar",
      prev: "Anterior",
      next: "Siguiente"
    },
    about: {
      eyebrow: "Quién está detrás",
      title: "Hola, soy Kuba.",
      paragraphs: [
        "Tras más de 5.000 miniaturas y 7 años diseñando, sigo pensando lo mismo: una buena miniatura no es la más bonita, es la que hace que tu dedo pare.",
        "Trabajo directamente con cada creador. Sin intermediarios y sin plantillas recicladas: me escribes a mí y te respondo yo.",
        "Si tienes un vídeo que merece más clics, cuéntamelo."
      ],
      captions: ["Valorant", "Overwatch 2", "Vlog"]
    },
    workflow: {
      eyebrow: "Proceso",
      title: "Así nace una miniatura",
      steps: [
        {
          title: "Brief",
          desc: "Me envías el título, la idea del vídeo y las capturas o fotos que quieras usar. Si tu canal ya tiene un estilo, lo respeto; si no, lo definimos juntos."
        },
        {
          title: "Diseño",
          desc: "Recibes la miniatura en 24–48 h, en JPG a 1920×1080 (Full HD) lista para subir. Las revisiones están incluidas hasta que te convenza."
        },
        {
          title: "Medición",
          desc: "Revisamos el CTR una vez publicado el vídeo. Lo que funciona se repite; lo que no, se ajusta en la siguiente."
        }
      ]
    },
    services: {
      eyebrow: "Precios",
      title: "Lo que cuesta una miniatura de YouTube",
      desc: "Precios fijos, sin permanencia. Si necesitas algo distinto, escríbeme.",
      note: "el que más me piden",
      popular: "El más elegido",
      perMonth: "/ mes",
      invoice: "Emito factura en todos los pedidos.",
      starter: {
        title: "Starter",
        price: "€150",
        desc: "Para subidas ocasionales o para probar mi estilo.",
        btn: "Elegir Starter",
        features: [
          "5 miniaturas",
          "Entrega en 48 h",
          "Revisiones incluidas",
          "Soporte por email"
        ]
      },
      growth: {
        title: "Growth",
        price: "€280",
        monthly: true,
        desc: "Para creadores que publican cada semana.",
        btn: "Elegir Growth",
        features: [
          "10 miniaturas al mes",
          "Entrega en 24–48 h",
          "Feedback y revisiones",
          "Análisis de título y contenido",
          "A/B testing (hasta 3)",
          "Soporte prioritario"
        ]
      },
      studio: {
        title: "Studio",
        price: "€750",
        monthly: true,
        desc: "Cobertura completa para canales profesionales.",
        btn: "Elegir Studio",
        features: [
          "30 miniaturas al mes",
          "Entrega en 24–48 h",
          "Feedback y revisiones",
          "Análisis completo de contenido",
          "A/B testing incluido",
          "Soporte de diseño dedicado"
        ]
      },
      sub: {
        title: "ThumbPro+",
        price: "A medida",
        desc: "Para canales que quieren crecer sin límites.",
        btn: "Consultar",
        features: [
          "Miniaturas ilimitadas",
          "Prioridad máxima, entrega en 24 h",
          "Logo y branding del canal",
          "Landing page personalizada",
          "Contacto directo"
        ]
      }
    },
    testimonials: {
      eyebrow: "Opiniones",
      title: "Lo dicen *ellos*, no yo",
      reviews: [
        {
          name: "StarWraith",
          role: "Streamer y YouTuber",
          text: "Trabajar con este equipo de miniaturas es, sin exagerar, una de las mejores decisiones que he tomado como creador de contenido. Llevamos mucho tiempo trabajando juntos y la confianza es total. Siempre cumplen con los plazos, nunca me han fallado ni una sola vez."
        },
        {
          name: "Toniki",
          role: "Streamer y YouTuber",
          text: "Trabajar con este equipo es lo mejor para un creador de contenido como yo. Siempre está entregado, nunca ha fallado a un pedido. Tiene iniciativa creativa y siempre está aprendiendo. No lo cambiaría por nadie ahora mismo."
        },
        {
          name: "Black Valorant en Español",
          role: "YouTuber y Streamer",
          text: "Llevo ya bastante tiempo trabajando con este equipo y la verdad es que estoy muy a gusto. Siempre cumplen con los plazos y nunca he tenido problemas con ningún pedido. Entienden rápido lo que les pido y muchas veces incluso mejoran la idea inicial."
        }
      ]
    },
    faq: {
      eyebrow: "FAQ",
      title: "Lo que todos me preguntan",
      desc: "¿No encuentras tu respuesta?",
      descLink: "Escríbeme.",
      invoice: {
        badge: "Factura",
        title: "¿Necesitas factura?",
        text: "Sí, emito factura en todos los pedidos. Solo indícame tus datos de facturación al hacer el encargo."
      },
      questions: [
        {
          q: "¿Cuánto cuesta una miniatura de YouTube?",
          a: "Un pack suelto de 5 miniaturas cuesta 150 €, es decir, 30 € cada una. Con los planes mensuales sale a 28 € (Growth) o 25 € (Studio) por miniatura."
        },
        {
          q: "¿Cuánto tarda un pedido?",
          a: "Entre 24 y 48 horas desde que tengo todo el material, según la complejidad de la miniatura."
        },
        {
          q: "¿Puedo pedir cambios?",
          a: "Sí. Todos los planes incluyen revisiones sin coste adicional."
        },
        {
          q: "¿Qué archivos recibo?",
          a: "Un JPG de alta calidad en 1920×1080 (Full HD), optimizado para YouTube."
        },
        {
          q: "¿Cómo funciona el plan mensual?",
          a: "Pides las miniaturas a medida que las necesitas durante el mes, y las entrego con prioridad. Puedes cancelar cuando quieras."
        },
        {
          q: "¿Te adaptas al estilo de mi canal?",
          a: "Siempre. Cada miniatura parte de tu identidad visual. Solo necesito tus ideas y referencias."
        },
        {
          q: "¿Qué métodos de pago aceptas?",
          a: "Transferencia bancaria, PayPal y tarjeta."
        }
      ]
    },
    contact: {
      eyebrow: "Contacto",
      title: "Cuéntame tu próximo vídeo.",
      note: "lo leo yo, no un bot",
      desc: "Respondo en menos de 24 horas. Indica el canal, el tipo de contenido y cuántas miniaturas necesitas.",
      checklist: [
        "Respuesta en menos de 24 h",
        "Presupuesto sin compromiso",
        "Factura en todos los pedidos",
        "Entrega en 24–48 h"
      ],
      form: {
        name: "Nombre o canal",
        namePlaceholder: "Tu nombre o @canal",
        email: "Email",
        emailPlaceholder: "tu@email.com",
        message: "Mensaje",
        messagePlaceholder: "Enlace al canal, idea del vídeo, cuántas miniaturas…",
        btn: "Enviar mensaje",
        sending: "Enviando…",
        success: "Mensaje enviado. Te respondo en menos de 24 h.",
        error: "No se pudo enviar el mensaje. Inténtalo de nuevo.",
        connError: "Error de conexión. Comprueba tu internet e inténtalo de nuevo.",
        prefill: (pkg) => `Hola, me interesa el plan ${pkg}. Mi canal es: `
      },
      disclaimer: "Al enviar este formulario aceptas que use tus datos solo para responderte."
    },
    footer: {
      rights: "Todos los derechos reservados.",
      cta: "¿Hablamos?",
      thanks: "Gracias por llegar hasta aquí.",
      top: "Volver arriba"
    }
  },

  // --- ANGIELSKI (EN) ---
  en: {
    meta: {
      title: "YouTube Thumbnail Designer for Gaming Channels | ThumbPro+",
      description: "Custom YouTube thumbnails for Valorant, Overwatch 2, Marvel Rivals, CS2 and vlogs. 24–48h delivery, revisions included. 5 thumbnails for $175.",
      service: "YouTube thumbnail design"
    },
    nav: {
      work: "Work",
      results: "Results",
      pricing: "Pricing",
      faq: "FAQ",
      contact: "Order a thumbnail",
      langName: "Language",
      themeLight: "Light mode",
      themeDark: "Dark mode"
    },
    hero: {
      title: ["Thumbnails", "that get"],
      highlight: "clicks",
      desc: "I design YouTube thumbnails for Valorant, Overwatch 2, Marvel Rivals and vlog creators. High-impact designs, 24–48h delivery and support for last-minute uploads.",
      btnPrimary: "Order a thumbnail",
      btnSecondary: "See the work",
      note: "I made every one of these"
    },
    stats: {
      thumbnails: "thumbnails delivered",
      clients: "creators served",
      years: "years designing",
      delivery: "turnaround"
    },
    clients: {
      label: "Trusted by"
    },
    feed: {
      eyebrow: "The feed",
      title: "In a crowded feed, the thumbnail seen first wins.",
      caseLabel: "Real case",
      views: "views",
      likes: "likes",
      live: "Live from YouTube",
      watch: "Watch the video"
    },
    results: {
      eyebrow: "More results",
      title: "Real channels, real numbers.",
      desc: "Views and likes update from YouTube. CTR comes from each channel's YouTube Studio.",
      channel: "Channel",
      views: "Views",
      ctr: "CTR",
      likes: "Likes",
      watch: "Watch on YouTube"
    },
    portfolio: {
      eyebrow: "Work",
      title: "Thumbnail portfolio",
      alt: (game) => `${game} YouTube thumbnail`,
      note: "just the latest…\n5,000+ in total!",
      desc: "A selection of recent thumbnails, by game.",
      filterAll: "All",
      loadMore: "Show more",
      showing: "Showing",
      of: "of",
      open: "Enlarge",
      close: "Close",
      prev: "Previous",
      next: "Next"
    },
    about: {
      eyebrow: "Who's behind it",
      title: "Hi, I'm Kuba.",
      paragraphs: [
        "After 5,000+ thumbnails and 7 years of designing, I still believe the same thing: a good thumbnail isn't the prettiest one, it's the one that stops your thumb.",
        "I work directly with every creator. No middlemen, no recycled templates: you write to me and I answer.",
        "Got a video that deserves more clicks? Tell me about it."
      ],
      captions: ["Valorant", "Overwatch 2", "Vlog"]
    },
    workflow: {
      eyebrow: "Process",
      title: "How a thumbnail is made",
      steps: [
        {
          title: "Brief",
          desc: "Send me the title, the video idea and any screenshots or photos you want in it. If your channel already has a look, I keep it; if not, we define one together."
        },
        {
          title: "Design",
          desc: "You get the thumbnail in 24–48h as a 1920×1080 (Full HD) JPG, ready to upload. Revisions are included until you're happy."
        },
        {
          title: "Measure",
          desc: "Once the video is live we check the CTR. What works gets repeated; what doesn't gets adjusted on the next one."
        }
      ]
    },
    services: {
      eyebrow: "Pricing",
      title: "What a YouTube thumbnail costs",
      desc: "Fixed prices, no lock-in. Need something different? Just ask.",
      note: "the one most people pick",
      popular: "Most chosen",
      perMonth: "/ month",
      invoice: "I issue an invoice for every order.",
      starter: {
        title: "Starter",
        price: "$175",
        desc: "For occasional uploads or to try my style.",
        btn: "Choose Starter",
        features: [
          "5 thumbnails",
          "48h delivery",
          "Revisions included",
          "Email support"
        ]
      },
      growth: {
        title: "Growth",
        price: "$330",
        monthly: true,
        desc: "For creators who upload every week.",
        btn: "Choose Growth",
        features: [
          "10 thumbnails per month",
          "24–48h delivery",
          "Feedback & revisions",
          "Title & content review",
          "A/B testing (up to 3)",
          "Priority support"
        ]
      },
      studio: {
        title: "Studio",
        price: "$885",
        monthly: true,
        desc: "Full coverage for professional channels.",
        btn: "Choose Studio",
        features: [
          "30 thumbnails per month",
          "24–48h delivery",
          "Feedback & revisions",
          "Full content & packaging review",
          "A/B testing included",
          "Dedicated design support"
        ]
      },
      sub: {
        title: "ThumbPro+",
        price: "Custom",
        desc: "For channels that want to grow without limits.",
        btn: "Get in touch",
        features: [
          "Unlimited thumbnails",
          "Top priority, 24h delivery",
          "Channel logo & branding",
          "Custom landing page",
          "Direct line"
        ]
      }
    },
    testimonials: {
      eyebrow: "Testimonials",
      title: "Don't take *my* word for it",
      reviews: [
        {
          name: "StarWraith",
          role: "Streamer & YouTuber",
          text: "Working with this thumbnail team is, without exaggeration, one of the best decisions I've made as a content creator. We've been working together for a long time and the trust is total. They always meet deadlines and have never failed me once."
        },
        {
          name: "Toniki",
          role: "Streamer & YouTuber",
          text: "Working with this team is the best thing for a content creator like me. They are always dedicated, never failed an order. They have creative initiative and are always learning. I wouldn't trade them for anyone else right now."
        },
        {
          name: "Black Valorant en Español",
          role: "YouTuber & Streamer",
          text: "I've been working with this team for quite some time and I'm honestly very pleased. They always meet deadlines and I've never had issues with any order. They quickly understand what I ask for and often even improve on the initial idea."
        }
      ]
    },
    faq: {
      eyebrow: "FAQ",
      title: "What everyone asks me",
      desc: "Can't find your answer?",
      descLink: "Write to me.",
      invoice: {
        badge: "Invoice",
        title: "Need an invoice?",
        text: "Yes, I issue an invoice for every order. Just send me your billing details when you place it."
      },
      questions: [
        {
          q: "How much does a YouTube thumbnail cost?",
          a: "A one-off pack of 5 thumbnails is $175, so $35 each. On a monthly plan it comes down to $33 (Growth) or $29.50 (Studio) per thumbnail."
        },
        {
          q: "Do you work with creators in the US and the UK?",
          a: "Yes. Everything happens online, so it doesn't matter where you're based. Prices are in US dollars."
        },
        {
          q: "How long does an order take?",
          a: "24 to 48 hours from when I have all the material, depending on the thumbnail's complexity."
        },
        {
          q: "Can I ask for changes?",
          a: "Yes. Every plan includes revisions at no extra cost."
        },
        {
          q: "What files do I get?",
          a: "A high-quality 1920×1080 (Full HD) JPG, optimized for YouTube."
        },
        {
          q: "How does the monthly plan work?",
          a: "You request thumbnails as you need them during the month and I deliver them with priority. Cancel anytime."
        },
        {
          q: "Will you match my channel's style?",
          a: "Always. Every thumbnail starts from your visual identity. I just need your ideas and references."
        },
        {
          q: "What payment methods do you accept?",
          a: "Bank transfer, PayPal and card."
        }
      ]
    },
    contact: {
      eyebrow: "Contact",
      title: "Tell me about your next video.",
      note: "read by me, not a bot",
      desc: "I reply within 24 hours. Mention your channel, the kind of content and how many thumbnails you need.",
      checklist: [
        "Reply within 24h",
        "Free, no-obligation quote",
        "Invoice for every order",
        "24–48h delivery"
      ],
      form: {
        name: "Name or channel",
        namePlaceholder: "Your name or @channel",
        email: "Email",
        emailPlaceholder: "you@email.com",
        message: "Message",
        messagePlaceholder: "Channel link, video idea, how many thumbnails…",
        btn: "Send message",
        sending: "Sending…",
        success: "Message sent. I'll get back to you within 24h.",
        error: "The message couldn't be sent. Please try again.",
        connError: "Connection error. Check your internet and try again.",
        prefill: (pkg) => `Hi, I'm interested in the ${pkg} plan. My channel is: `
      },
      disclaimer: "By sending this form you agree that I use your details only to reply to you."
    },
    footer: {
      rights: "All rights reserved.",
      cta: "Let's talk",
      thanks: "Thanks for scrolling this far.",
      top: "Back to top"
    }
  },

  // --- POLSKI (PL) ---
  pl: {
    meta: {
      title: "Miniatury na YouTube dla twórców gamingowych | ThumbPro+",
      description: "Miniatury na YouTube do Valoranta, Overwatcha 2, Marvel Rivals, CS2 i vlogów. Realizacja w 24–48 h, poprawki w cenie. 5 miniatur za 650 zł.",
      service: "Projektowanie miniatur na YouTube"
    },
    nav: {
      work: "Prace",
      results: "Wyniki",
      pricing: "Cennik",
      faq: "FAQ",
      contact: "Zamów miniaturę",
      langName: "Język",
      themeLight: "Tryb jasny",
      themeDark: "Tryb ciemny"
    },
    hero: {
      title: ["Miniatury,", "w które się"],
      highlight: "klika",
      desc: "Projektuję miniatury na YouTube dla twórców Valoranta, Overwatcha 2, Marvel Rivals i vlogów. Projekty, które przyciągają wzrok, realizacja w 24–48 h i wsparcie przy publikacjach na ostatnią chwilę.",
      btnPrimary: "Zamów miniaturę",
      btnSecondary: "Zobacz prace",
      note: "każdą z nich zrobiłem ja"
    },
    stats: {
      thumbnails: "dostarczonych miniatur",
      clients: "obsłużonych twórców",
      years: "lat projektowania",
      delivery: "czas realizacji"
    },
    clients: {
      label: "Zaufali mi"
    },
    feed: {
      eyebrow: "Feed",
      title: "W zatłoczonym feedzie wygrywa miniatura, którą widać pierwszą.",
      caseLabel: "Prawdziwy przypadek",
      views: "wyświetlenia",
      likes: "polubienia",
      live: "Na żywo z YouTube",
      watch: "Zobacz film"
    },
    results: {
      eyebrow: "Więcej wyników",
      title: "Prawdziwe kanały, prawdziwe liczby.",
      desc: "Wyświetlenia i polubienia aktualizują się z YouTube. CTR pochodzi z YouTube Studio każdego kanału.",
      channel: "Kanał",
      views: "Wyświetlenia",
      ctr: "CTR",
      likes: "Polubienia",
      watch: "Zobacz na YouTube"
    },
    portfolio: {
      eyebrow: "Prace",
      title: "Portfolio",
      alt: (game) => `Miniatura na YouTube: ${game}`,
      note: "tylko te najnowsze…\nłącznie ponad 5000!",
      desc: "Wybór najnowszych miniatur, podzielonych według gier.",
      filterAll: "Wszystkie",
      loadMore: "Pokaż więcej",
      showing: "Widać",
      of: "z",
      open: "Powiększ",
      close: "Zamknij",
      prev: "Poprzednia",
      next: "Następna"
    },
    about: {
      eyebrow: "Kto za tym stoi",
      title: "Cześć, jestem Kuba.",
      paragraphs: [
        "Po ponad 5000 miniatur i 7 latach projektowania wciąż uważam to samo: dobra miniatura to nie ta najładniejsza, tylko ta, przy której zatrzymujesz kciuk.",
        "Pracuję bezpośrednio z każdym twórcą. Bez pośredników i bez gotowych szablonów: piszesz do mnie i odpowiadam ja.",
        "Masz film, który zasługuje na więcej kliknięć? Napisz do mnie."
      ],
      captions: ["Valorant", "Overwatch 2", "Vlog"]
    },
    workflow: {
      eyebrow: "Proces",
      title: "Jak powstaje miniatura",
      steps: [
        {
          title: "Brief",
          desc: "Wysyłasz mi tytuł, pomysł na film i zrzuty ekranu lub zdjęcia, które chcesz wykorzystać. Jeśli kanał ma już swój styl, trzymam się go. Jeśli nie, ustalimy go razem."
        },
        {
          title: "Projekt",
          desc: "Miniaturę dostajesz w 24–48 h jako JPG w 1920×1080 (Full HD), gotową do wgrania. Poprawki są w cenie, aż wszystko będzie Ci pasować."
        },
        {
          title: "Pomiar",
          desc: "Po publikacji filmu sprawdzamy CTR. To, co działa, powtarzamy. To, co nie działa, poprawiamy w kolejnej miniaturze."
        }
      ]
    },
    services: {
      eyebrow: "Cennik",
      title: "Ile to kosztuje",
      desc: "Stałe ceny, bez zobowiązań. Potrzebujesz czegoś innego? Napisz do mnie.",
      note: "ten biorą najczęściej",
      popular: "Najpopularniejszy",
      perMonth: "/ mies.",
      invoice: "Do każdego zamówienia wystawiam fakturę.",
      starter: {
        title: "Starter",
        price: "650 zł",
        desc: "Na pojedyncze filmy albo żeby sprawdzić mój styl.",
        btn: "Wybieram Starter",
        features: [
          "5 miniatur",
          "Realizacja w 48 h",
          "Poprawki w cenie",
          "Wsparcie mailowe"
        ]
      },
      growth: {
        title: "Growth",
        price: "1190 zł",
        monthly: true,
        desc: "Dla twórców, którzy publikują co tydzień.",
        btn: "Wybieram Growth",
        features: [
          "10 miniatur miesięcznie",
          "Realizacja w 24–48 h",
          "Feedback i poprawki",
          "Analiza tytułu i treści",
          "Testy A/B (do 3)",
          "Priorytetowe wsparcie"
        ]
      },
      studio: {
        title: "Studio",
        price: "3190 zł",
        monthly: true,
        desc: "Pełna obsługa dla profesjonalnych kanałów.",
        btn: "Wybieram Studio",
        features: [
          "30 miniatur miesięcznie",
          "Realizacja w 24–48 h",
          "Feedback i poprawki",
          "Pełna analiza treści",
          "Testy A/B w cenie",
          "Dedykowane wsparcie projektowe"
        ]
      },
      sub: {
        title: "ThumbPro+",
        price: "Indywidualnie",
        desc: "Dla kanałów, które chcą rosnąć bez ograniczeń.",
        btn: "Zapytaj",
        features: [
          "Nielimitowane miniatury",
          "Najwyższy priorytet, realizacja w 24 h",
          "Logo i branding kanału",
          "Własny landing page",
          "Bezpośredni kontakt"
        ]
      }
    },
    testimonials: {
      eyebrow: "Opinie",
      title: "Mówią *oni*, nie ja",
      reviews: [
        {
          name: "StarWraith",
          role: "Streamer i YouTuber",
          text: "Współpraca z tym zespołem od miniatur to bez przesady jedna z najlepszych decyzji, jakie podjąłem jako twórca. Pracujemy razem od dawna i ufam im w stu procentach. Zawsze dotrzymują terminów, ani razu mnie nie zawiedli."
        },
        {
          name: "Toniki",
          role: "Streamer i YouTuber",
          text: "Praca z tym zespołem to najlepsze, co może spotkać takiego twórcę jak ja. Zawsze zaangażowany, nigdy nie zawalił żadnego zamówienia. Ma inicjatywę twórczą i ciągle się uczy. Teraz nie zamieniłbym go na nikogo."
        },
        {
          name: "Black Valorant en Español",
          role: "YouTuber i streamer",
          text: "Współpracuję z tym zespołem już dość długo i naprawdę jestem zadowolony. Zawsze dotrzymują terminów i nigdy nie miałem problemu z żadnym zamówieniem. Szybko łapią, o co mi chodzi, a często nawet ulepszają mój pomysł."
        }
      ]
    },
    faq: {
      eyebrow: "FAQ",
      title: "O to pytają wszyscy",
      desc: "Nie ma tu Twojego pytania?",
      descLink: "Napisz do mnie.",
      invoice: {
        badge: "Faktura",
        title: "Potrzebujesz faktury?",
        text: "Tak, do każdego zamówienia wystawiam fakturę. Podaj tylko dane do faktury przy składaniu zamówienia."
      },
      questions: [
        {
          q: "Ile trwa realizacja zamówienia?",
          a: "Od 24 do 48 godzin od momentu, gdy mam wszystkie materiały, zależnie od złożoności miniatury."
        },
        {
          q: "Czy mogę poprosić o poprawki?",
          a: "Tak. Wszystkie pakiety obejmują poprawki bez dodatkowych kosztów."
        },
        {
          q: "Jakie pliki dostanę?",
          a: "JPG w wysokiej jakości, 1920×1080 (Full HD), zoptymalizowany pod YouTube."
        },
        {
          q: "Jak działa pakiet miesięczny?",
          a: "Zamawiasz miniatury w miarę potrzeb w ciągu miesiąca, a ja realizuję je priorytetowo. Możesz zrezygnować w dowolnym momencie."
        },
        {
          q: "Dopasujesz się do stylu mojego kanału?",
          a: "Zawsze. Każda miniatura wychodzi od identyfikacji wizualnej Twojego kanału. Potrzebuję tylko Twoich pomysłów i inspiracji."
        },
        {
          q: "Jakie formy płatności akceptujesz?",
          a: "Przelew bankowy, PayPal i kartę."
        }
      ]
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Opowiedz mi o swoim następnym filmie.",
      note: "czytam to sam, nie bot",
      desc: "Odpowiadam w ciągu 24 godzin. Napisz, jaki to kanał, jakie treści tworzysz i ile miniatur potrzebujesz.",
      checklist: [
        "Odpowiedź w ciągu 24 h",
        "Wycena bez zobowiązań",
        "Faktura do każdego zamówienia",
        "Realizacja w 24–48 h"
      ],
      form: {
        name: "Imię lub kanał",
        namePlaceholder: "Twoje imię lub @kanał",
        email: "E-mail",
        emailPlaceholder: "ty@email.com",
        message: "Wiadomość",
        messagePlaceholder: "Link do kanału, pomysł na film, ile miniatur…",
        btn: "Wyślij wiadomość",
        sending: "Wysyłanie…",
        success: "Wiadomość wysłana. Odpowiem w ciągu 24 h.",
        error: "Nie udało się wysłać wiadomości. Spróbuj ponownie.",
        connError: "Błąd połączenia. Sprawdź internet i spróbuj ponownie.",
        prefill: (pkg) => `Cześć, interesuje mnie pakiet ${pkg}. Mój kanał: `
      },
      disclaimer: "Wysyłając formularz, zgadzasz się, że użyję Twoich danych tylko po to, żeby Ci odpowiedzieć."
    },
    footer: {
      rights: "Wszelkie prawa zastrzeżone.",
      cta: "Pogadajmy?",
      thanks: "Dzięki za przewinięcie aż tutaj.",
      top: "Do góry"
    }
  }
};
