// Teksty strony w trzech językach. Między liczbą a jednostką (24–48 h, 650 zł) jest twarda spacja, żeby się nie rozdzielały;
// \u2060 po myślniku w zakresie działa tak samo (24–48 zostaje w jednej linii).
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
      title: "Diseñador de miniaturas de YouTube | ThumbPro+",
      description: "Miniaturas de YouTube para cualquier canal: negocios, salud, entretenimiento, educación, noticias o gaming. Entrega en 24–48 h. 5 miniaturas por 150 €.",
      service: "Diseño de miniaturas de YouTube"
    },
    nav: {
      work: "Portfolio",
      results: "Resultados",
      process: "Proceso",
      pricing: "Precios",
      reviews: "Opiniones",
      simulator: "Simulador",
      faq: "Preguntas frecuentes",
      contact: "Pedir miniatura",
      call: "Llamada de 15 min",
      langName: "Idioma",
      themeLight: "Modo claro",
      themeDark: "Modo oscuro"
    },
    hero: {
      title: ["Miniaturas", "que hacen"],
      highlight: "click",
      desc: "Miniaturas de YouTube para cualquier canal, hable de lo que hable. Entrega en 24–\u206048 h.",
      btnPrimary: "Pedir miniatura",
      btnSecondary: "Ver portfolio"
    },
    stats: {
      thumbnails: "miniaturas",
      clients: "creadores",
      years: "años diseñando",
      delivery: "de entrega"
    },
    feed: {
      title: "Una buena miniatura no es la más bonita, es la que hace que tu dedo pare"
    },
    results: {
      // "636 K visitas", ale "1,2 M de visitas" (tak jak na hiszpańskim YouTube)
      views: (n) => (n >= 1e6 ? "de visitas" : "visitas"),
      subscribers: "suscriptores"
    },
    // Teczki twórców na stronie głównej i ich strony (/creadores/black)
    creators: {
      title: "Creadores que repiten",
      made: (count) => `+${count} miniaturas`,
      see: "Abrir carpeta",
      heading: "Miniaturas para",
      all: "Creadores",
      more: "Más creadores",
      meta: ({ name, subscribers }) => ({
        title: `Miniaturas para ${name} | ThumbPro+`,
        description: `Miniaturas de YouTube diseñadas para ${name} (${subscribers} suscriptores). Entrega en 24–48\u00a0h y revisiones incluidas. 5 miniaturas por 150\u00a0€.`
      })
    },
    beforeAfter: {
      title: "Antes y después",
      before: "Antes",
      after: "Después",
      example: (n) => `Ver ejemplo ${n}`
    },
    portfolio: {
      title: (count) => `Más de ${count} miniaturas.\nEstas son algunas`,
      all: "Todo",
      more: "Cargar más",
      open: "Ampliar",
      close: "Cerrar",
      prev: "Anterior",
      next: "Siguiente"
    },
    workflow: {
      title: "Así nace una miniatura",
      steps: [
        { title: "Brief", desc: "Nos pasas el título y tu idea." },
        { title: "Diseño", desc: "Realizamos tu miniatura en 24–\u206048 h." },
        { title: "Revisión", desc: "Ajustamos y modificamos todo a tu gusto." }
      ]
    },
    services: {
      title: "Precios",
      popular: "El más elegido",
      perMonth: "/ mes",
      facts: ["JPG en Full HD y 4K", "Factura en todos los pedidos", "Transferencia, PayPal o tarjeta", "Cancela cuando quieras"],
      starter: {
        title: "Starter",
        desc: "Un pack suelto, sin suscripción.",
        price: "150 €",
        each: "30 € por miniatura",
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
        desc: "Para canales que suben dos o tres vídeos por semana.",
        price: "280 €",
        each: "28 € por miniatura",
        monthly: true,
        btn: "Elegir Growth",
        features: [
          "10 miniaturas al mes",
          "Entrega en 24–\u206048 h",
          "Feedback y revisiones",
          "Análisis de título y contenido",
          "A/B testing (hasta 3)",
          "Soporte prioritario"
        ]
      },
      studio: {
        title: "Studio",
        desc: "Para canales que suben un vídeo al día.",
        price: "750 €",
        each: "25 € por miniatura",
        monthly: true,
        btn: "Elegir Studio",
        features: [
          "30 miniaturas al mes",
          "Entrega en 24–\u206048 h",
          "Feedback y revisiones",
          "Análisis completo de contenido",
          "A/B testing incluido",
          "Soporte de diseño dedicado"
        ]
      },
      sub: {
        title: "ThumbPro+",
        desc: "Miniaturas sin límite y toda la imagen de tu canal.",
        price: "A medida",
        btn: "Pedir llamada",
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
      title: "Pregúntales a nuestros clientes",
      reviews: [
        {
          name: "Black Valorant en Español",
          text: "Llevo ya bastante tiempo trabajando con este equipo y la verdad es que estoy muy a gusto. Siempre cumplen con los plazos y nunca he tenido problemas con ningún pedido. Entienden rápido lo que les pido y muchas veces incluso mejoran la idea inicial.",
          key: "muchas veces incluso mejoran la idea inicial"
        },
        {
          name: "Toniki",
          text: "Trabajar con este equipo es lo mejor para un creador de contenido como yo. Siempre está entregado, nunca ha fallado a un pedido. Tiene iniciativa creativa y siempre está aprendiendo. No lo cambiaría por nadie ahora mismo.",
          key: "No lo cambiaría por nadie ahora mismo"
        },
        {
          name: "StarWraith",
          text: "Trabajar con este equipo de miniaturas es, sin exagerar, una de las mejores decisiones que he tomado como creador de contenido. Llevamos mucho tiempo trabajando juntos y la confianza es total. Siempre cumplen con los plazos, nunca me han fallado ni una sola vez.",
          key: "una de las mejores decisiones que he tomado como creador de contenido"
        }
      ]
    },
    faq: {
      title: "Preguntas frecuentes",
      // Na stronach gier pierwsze pytanie brzmi np. "¿Cuánto cuesta una miniatura de Valorant?" (games.js)
      price: {
        q: "¿Cuánto cuesta una miniatura de YouTube?",
        a: "Un pack suelto de 5 miniaturas cuesta 150 €, es decir, 30 € cada una. Con los planes mensuales sale a 28 € (Growth) o 25 € (Studio) por miniatura."
      },
      questions: [
        {
          q: "¿Haces miniaturas de cualquier tema?",
          a: "Sí. Negocios, salud, educación, noticias, viajes, gaming o lo que lleve tu canal. Con el título del vídeo y un par de miniaturas que te gusten tengo para empezar."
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
          q: "¿En qué formato recibo las miniaturas?",
          a: "En JPG de alta calidad y en dos tamaños: Full HD (1920×1080) y 4K (3840×2160), el que recomienda YouTube."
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
        },
        {
          q: "¿Emites factura?",
          a: "Sí, en todos los pedidos. Solo indícame tus datos de facturación al hacer el encargo."
        },
        {
          q: "¿Podemos hablar antes de pedir?",
          a: "Sí. Pide una llamada de 15 minutos, gratis y sin compromiso."
        }
      ]
    },
    contact: {
      title: "Cuéntame tu próximo vídeo",
      tabs: { message: "Mensaje", call: "Llamada de 15 min" },
      form: {
        name: "Nombre",
        namePlaceholder: "Tu nombre",
        email: "Email",
        emailPlaceholder: "tu@email.com",
        optional: "opcional",
        channel: "Canal de YouTube",
        channelPlaceholder: "youtube.com/@tucanal",
        plan: "¿Qué necesitas?",
        otherPlan: "Otra cantidad",
        message: "Mensaje",
        messagePlaceholder: "Idea del vídeo, fecha, miniaturas que te gustan…",
        images: "Añadir imágenes",
        removeImage: "Quitar imagen",
        badImage: "No se pudo abrir esa imagen. Prueba con un JPG o un PNG.",
        btn: "Enviar mensaje",
        sending: "Enviando…",
        success: "Mensaje enviado. Te respondo en menos de 24 h.",
        error: "No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme por X.",
        connError: "Error de conexión. Comprueba tu internet e inténtalo de nuevo."
      },
      call: {
        days: "¿Qué días te van bien?",
        time: "¿En qué momento?",
        localTime: "tu hora local",
        slots: ["Por la mañana", "Por la tarde", "Por la noche"],
        topic: "¿De qué quieres hablar?",
        topicPlaceholder: "Tu canal, el plan que te interesa…",
        btn: "Pedir llamada",
        book: "Elegir día y hora",
        success: "Recibido. Te escribo para confirmar la hora."
      },
      direct: (name) => `Escríbeme por ${name}`,
      disclaimer: "Te respondo en menos de 24 h. Al enviar aceptas que use tus datos solo para eso.",
      // Con las páginas legales activas (src/data/titular.js) sale este en lugar del anterior
      privacy: (owner) => `Te respondo en menos de 24\u00a0h. Responsable de tus datos: ${owner}. Los uso solo para contestarte, porque me lo pides, y no los cedo a nadie. Puedes consultarlos, corregirlos o borrarlos.`,
      privacyLink: "Política de privacidad"
    },
    footer: {
      rights: "Todos los derechos reservados.",
      top: "Volver arriba"
    },
    notFound: {
      title: "Esta página no existe",
      link: "Volver al inicio"
    }
  },

  // --- ANGIELSKI (EN) ---
  en: {
    meta: {
      title: "YouTube Thumbnail Designer for Any Channel | ThumbPro+",
      description: "Custom YouTube thumbnails for any channel: business, health, entertainment, education, news or gaming. 24–48h delivery. 5 thumbnails for $175.",
      service: "YouTube thumbnail design"
    },
    nav: {
      work: "Portfolio",
      results: "Results",
      process: "Process",
      pricing: "Pricing",
      reviews: "Reviews",
      simulator: "Simulator",
      faq: "FAQ",
      contact: "Order a thumbnail",
      call: "15-min call",
      langName: "Language",
      themeLight: "Light mode",
      themeDark: "Dark mode"
    },
    hero: {
      title: ["Thumbnails", "that get"],
      highlight: "clicks",
      desc: "YouTube thumbnails for any channel, whatever it's about. Delivered in 24–\u206048h.",
      btnPrimary: "Order a thumbnail",
      btnSecondary: "See portfolio"
    },
    stats: {
      thumbnails: "thumbnails",
      clients: "creators",
      years: "years designing",
      delivery: "turnaround"
    },
    feed: {
      title: "A good thumbnail isn't the prettiest one, it's the one that stops your thumb"
    },
    results: {
      views: () => "views",
      subscribers: "subscribers"
    },
    creators: {
      title: "Creators who keep coming back",
      made: (count) => `${count}+ thumbnails`,
      see: "Open folder",
      heading: "Thumbnails for",
      all: "Creators",
      more: "More creators",
      meta: ({ name, subscribers }) => ({
        title: `Thumbnails for ${name} | ThumbPro+`,
        description: `YouTube thumbnails designed for ${name} (${subscribers} subscribers). 24–48h delivery, revisions included. 5 thumbnails for $175.`
      })
    },
    beforeAfter: {
      title: "Before and after",
      before: "Before",
      after: "After",
      example: (n) => `Show example ${n}`
    },
    portfolio: {
      title: (count) => `Over ${count} thumbnails.\nHere are a few`,
      all: "All",
      more: "Load more",
      open: "Enlarge",
      close: "Close",
      prev: "Previous",
      next: "Next"
    },
    workflow: {
      title: "How a thumbnail is made",
      steps: [
        { title: "Brief", desc: "Send us the title and your idea." },
        { title: "Design", desc: "We make your thumbnail in 24–\u206048h." },
        { title: "Revisions", desc: "We tweak and change anything you like." }
      ]
    },
    services: {
      title: "Pricing",
      popular: "Most chosen",
      perMonth: "/ month",
      facts: ["JPG in Full HD and 4K", "Invoice with every order", "Bank transfer, PayPal or card", "Cancel anytime"],
      starter: {
        title: "Starter",
        desc: "A one-off pack, no subscription.",
        price: "$175",
        each: "$35 per thumbnail",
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
        desc: "For channels posting two or three videos a week.",
        price: "$330",
        each: "$33 per thumbnail",
        monthly: true,
        btn: "Choose Growth",
        features: [
          "10 thumbnails per month",
          "24–\u206048h delivery",
          "Feedback & revisions",
          "Title & content review",
          "A/B testing (up to 3)",
          "Priority support"
        ]
      },
      studio: {
        title: "Studio",
        desc: "For channels posting a video every day.",
        price: "$885",
        each: "$29.50 per thumbnail",
        monthly: true,
        btn: "Choose Studio",
        features: [
          "30 thumbnails per month",
          "24–\u206048h delivery",
          "Feedback & revisions",
          "Full content & packaging review",
          "A/B testing included",
          "Dedicated design support"
        ]
      },
      sub: {
        title: "ThumbPro+",
        desc: "No limit on thumbnails, plus your channel's whole look.",
        price: "Custom",
        btn: "Request a call",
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
      title: "Ask our clients",
      reviews: [
        {
          name: "Black Valorant en Español",
          text: "I've been working with this team for quite some time and I'm honestly very pleased. They always meet deadlines and I've never had issues with any order. They quickly understand what I ask for and often even improve on the initial idea.",
          key: "often even improve on the initial idea"
        },
        {
          name: "Toniki",
          text: "Working with this team is the best thing for a content creator like me. They are always dedicated, never failed an order. They have creative initiative and are always learning. I wouldn't trade them for anyone else right now.",
          key: "I wouldn't trade them for anyone else right now"
        },
        {
          name: "StarWraith",
          text: "Working with this thumbnail team is, without exaggeration, one of the best decisions I've made as a content creator. We've been working together for a long time and the trust is total. They always meet deadlines and have never failed me once.",
          key: "one of the best decisions I've made as a content creator"
        }
      ]
    },
    faq: {
      title: "Frequently asked questions",
      price: {
        q: "How much does a YouTube thumbnail cost?",
        a: "A one-off pack of 5 thumbnails is $175, so $35 each. On a monthly plan it comes down to $33 (Growth) or $29.50 (Studio) per thumbnail."
      },
      questions: [
        {
          q: "Do you make thumbnails on any topic?",
          a: "Yes. Business, health, education, news, travel, gaming or whatever your channel covers. The video title and a couple of thumbnails you like are enough to get started."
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
          q: "What format do the thumbnails come in?",
          a: "High-quality JPG in two sizes: Full HD (1920×1080) and 4K (3840×2160), the one YouTube recommends."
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
        },
        {
          q: "Do you issue invoices?",
          a: "Yes, for every order. Just send me your billing details when you place it."
        },
        {
          q: "Can we talk before I order?",
          a: "Yes. Request a 15-minute call, free and with no obligation."
        }
      ]
    },
    contact: {
      title: "Tell me about your next video",
      tabs: { message: "Message", call: "15-min call" },
      form: {
        name: "Name",
        namePlaceholder: "Your name",
        email: "Email",
        emailPlaceholder: "you@email.com",
        optional: "optional",
        channel: "YouTube channel",
        channelPlaceholder: "youtube.com/@yourchannel",
        plan: "What do you need?",
        otherPlan: "Another amount",
        message: "Message",
        messagePlaceholder: "Video idea, date, thumbnails you like…",
        images: "Add images",
        removeImage: "Remove image",
        badImage: "That image couldn't be opened. Try a JPG or a PNG.",
        btn: "Send message",
        sending: "Sending…",
        success: "Message sent. I'll get back to you within 24h.",
        error: "The message couldn't be sent. Try again or message me on X.",
        connError: "Connection error. Check your internet and try again."
      },
      call: {
        days: "Which days work for you?",
        time: "What time of day?",
        localTime: "your local time",
        slots: ["Morning", "Afternoon", "Evening"],
        topic: "What do you want to talk about?",
        topicPlaceholder: "Your channel, the plan you're considering…",
        btn: "Request a call",
        book: "Pick a day and time",
        success: "Got it. I'll email you to confirm the time."
      },
      direct: (name) => `Message me on ${name}`,
      disclaimer: "I reply within 24h. By sending this you agree that I use your details only for that.",
      privacy: (owner) => `I reply within 24h. Your data controller is ${owner}. I use your details only to answer you, because you asked me to, and share them with no one. You can see, correct or delete them.`,
      privacyLink: "Privacy policy"
    },
    footer: {
      rights: "All rights reserved.",
      top: "Back to top"
    },
    notFound: {
      title: "This page doesn't exist",
      link: "Back to the homepage"
    }
  },

  // --- POLSKI (PL) ---
  pl: {
    meta: {
      title: "Miniatury na YouTube dla każdego kanału | ThumbPro+",
      description: "Miniatury na YouTube dla każdego kanału: biznes, zdrowie, rozrywka, edukacja, wiadomości czy gaming. Realizacja w 24–48 h. 5 miniatur za 650 zł.",
      service: "Projektowanie miniatur na YouTube"
    },
    nav: {
      work: "Portfolio",
      results: "Wyniki",
      process: "Proces",
      pricing: "Cennik",
      reviews: "Opinie",
      simulator: "Symulator",
      faq: "Częste pytania",
      contact: "Zamów miniaturę",
      call: "Rozmowa 15 min",
      langName: "Język",
      themeLight: "Tryb jasny",
      themeDark: "Tryb ciemny"
    },
    hero: {
      title: ["Miniatury,", "w które się"],
      highlight: "klika",
      desc: "Miniatury na YouTube dla każdego kanału, niezależnie od tematu. Gotowe w 24–\u206048 h.",
      btnPrimary: "Zamów miniaturę",
      btnSecondary: "Zobacz portfolio"
    },
    stats: {
      thumbnails: "miniatur",
      clients: "twórców",
      years: "lat projektowania",
      delivery: "czas realizacji"
    },
    feed: {
      title: "Dobra miniatura to nie ta najładniejsza, tylko ta, przy której zatrzymujesz kciuk"
    },
    results: {
      views: () => "wyświetleń",
      subscribers: "subskrypcji"
    },
    creators: {
      title: "Twórcy, którzy wracają po kolejne",
      made: (count) => `${count}+ miniatur`,
      see: "Otwórz teczkę",
      heading: "Miniatury dla kanału",
      all: "Twórcy",
      more: "Więcej twórców",
      meta: ({ name, subscribers }) => ({
        title: `Miniatury dla kanału ${name} | ThumbPro+`,
        description: `Miniatury na YouTube dla kanału ${name} (${subscribers} subskrypcji). Realizacja w 24–48\u00a0h, poprawki w cenie. 5 miniatur za 650\u00a0zł.`
      })
    },
    beforeAfter: {
      title: "Przed i po",
      before: "Przed",
      after: "Po",
      example: (n) => `Pokaż przykład ${n}`
    },
    portfolio: {
      title: (count) => `Ponad ${count} miniatur.\nOto kilka z nich`,
      all: "Wszystkie",
      more: "Pokaż więcej",
      open: "Powiększ",
      close: "Zamknij",
      prev: "Poprzednia",
      next: "Następna"
    },
    workflow: {
      title: "Jak powstaje miniatura",
      steps: [
        { title: "Brief", desc: "Podsyłasz nam tytuł i swój pomysł." },
        { title: "Projekt", desc: "Robimy miniaturę w 24–\u206048 h." },
        { title: "Poprawki", desc: "Poprawiamy i zmieniamy wszystko pod Ciebie." }
      ]
    },
    services: {
      title: "Cennik",
      popular: "Najpopularniejszy",
      perMonth: "/ mies.",
      facts: ["JPG w Full HD i 4K", "Faktura do każdego zamówienia", "Przelew, PayPal lub karta", "Rezygnujesz, kiedy chcesz"],
      starter: {
        title: "Starter",
        desc: "Jednorazowa paczka, bez abonamentu.",
        price: "650 zł",
        each: "130 zł za miniaturę",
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
        desc: "Dla kanałów z dwoma, trzema filmami w tygodniu.",
        price: "1190 zł",
        each: "119 zł za miniaturę",
        monthly: true,
        btn: "Wybieram Growth",
        features: [
          "10 miniatur miesięcznie",
          "Realizacja w 24–\u206048 h",
          "Feedback i poprawki",
          "Analiza tytułu i treści",
          "Testy A/B (do 3)",
          "Priorytetowe wsparcie"
        ]
      },
      studio: {
        title: "Studio",
        desc: "Dla kanałów z filmem każdego dnia.",
        price: "3190 zł",
        each: "ok. 106 zł za miniaturę",
        monthly: true,
        btn: "Wybieram Studio",
        features: [
          "30 miniatur miesięcznie",
          "Realizacja w 24–\u206048 h",
          "Feedback i poprawki",
          "Pełna analiza treści",
          "Testy A/B w cenie",
          "Dedykowane wsparcie projektowe"
        ]
      },
      sub: {
        title: "ThumbPro+",
        desc: "Miniatury bez limitu i cały wygląd Twojego kanału.",
        price: "Indywidualnie",
        btn: "Umów rozmowę",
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
      title: "Zapytaj naszych klientów",
      reviews: [
        {
          name: "Black Valorant en Español",
          text: "Współpracuję z tym zespołem już dość długo i naprawdę jestem zadowolony. Zawsze dotrzymują terminów i nigdy nie miałem problemu z żadnym zamówieniem. Szybko łapią, o co mi chodzi, a często nawet ulepszają mój pomysł.",
          key: "często nawet ulepszają mój pomysł"
        },
        {
          name: "Toniki",
          text: "Praca z tym zespołem to najlepsze, co może spotkać takiego twórcę jak ja. Zawsze zaangażowany, nigdy nie zawalił żadnego zamówienia. Ma inicjatywę twórczą i ciągle się uczy. Teraz nie zamieniłbym go na nikogo.",
          key: "Teraz nie zamieniłbym go na nikogo"
        },
        {
          name: "StarWraith",
          text: "Współpraca z tym zespołem od miniatur to bez przesady jedna z najlepszych decyzji, jakie podjąłem jako twórca. Pracujemy razem od dawna i ufam im w stu procentach. Zawsze dotrzymują terminów, ani razu mnie nie zawiedli.",
          key: "jedna z najlepszych decyzji, jakie podjąłem jako twórca"
        }
      ]
    },
    faq: {
      title: "Najczęstsze pytania",
      price: {
        q: "Ile kosztuje miniatura na YouTube?",
        a: "Pakiet 5 miniatur kosztuje 650 zł, czyli 130 zł za sztukę. W pakietach miesięcznych wychodzi 119 zł (Growth) albo około 106 zł (Studio) za miniaturę."
      },
      questions: [
        {
          q: "Robisz miniatury na każdy temat?",
          a: "Tak. Biznes, zdrowie, edukacja, wiadomości, podróże, gaming albo cokolwiek, o czym jest Twój kanał. Na start wystarczą mi tytuł filmu i parę miniatur, które Ci się podobają."
        },
        {
          q: "Ile trwa realizacja zamówienia?",
          a: "Od 24 do 48 godzin od momentu, gdy mam wszystkie materiały, zależnie od złożoności miniatury."
        },
        {
          q: "Czy mogę poprosić o poprawki?",
          a: "Tak. Wszystkie pakiety obejmują poprawki bez dodatkowych kosztów."
        },
        {
          q: "W jakim formacie dostanę miniatury?",
          a: "W JPG wysokiej jakości, w dwóch rozmiarach: Full HD (1920×1080) i 4K (3840×2160), czyli w takim, jaki zaleca YouTube."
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
        },
        {
          q: "Wystawiasz faktury?",
          a: "Tak, do każdego zamówienia. Podaj tylko dane do faktury przy składaniu zamówienia."
        },
        {
          q: "Możemy porozmawiać przed zamówieniem?",
          a: "Tak. Umów 15-minutową rozmowę, za darmo i bez zobowiązań."
        }
      ]
    },
    contact: {
      title: "Opowiedz mi o swoim następnym filmie",
      tabs: { message: "Wiadomość", call: "Rozmowa 15 min" },
      form: {
        name: "Imię",
        namePlaceholder: "Twoje imię",
        email: "E-mail",
        emailPlaceholder: "ty@email.com",
        optional: "opcjonalnie",
        channel: "Kanał na YouTube",
        channelPlaceholder: "youtube.com/@twojkanal",
        plan: "Czego potrzebujesz?",
        otherPlan: "Inna liczba",
        message: "Wiadomość",
        messagePlaceholder: "Pomysł na film, termin, miniatury, które Ci się podobają…",
        images: "Dodaj obrazy",
        removeImage: "Usuń obraz",
        badImage: "Nie udało się otworzyć tego obrazu. Spróbuj z plikiem JPG lub PNG.",
        btn: "Wyślij wiadomość",
        sending: "Wysyłanie…",
        success: "Wiadomość wysłana. Odpowiem w ciągu 24 h.",
        error: "Nie udało się wysłać wiadomości. Spróbuj ponownie albo napisz do mnie na X.",
        connError: "Błąd połączenia. Sprawdź internet i spróbuj ponownie."
      },
      call: {
        days: "Które dni Ci pasują?",
        time: "O jakiej porze?",
        localTime: "Twój czas lokalny",
        slots: ["Rano", "Po południu", "Wieczorem"],
        topic: "O czym chcesz porozmawiać?",
        topicPlaceholder: "Twój kanał, pakiet, który Cię interesuje…",
        btn: "Poproś o rozmowę",
        book: "Wybierz dzień i godzinę",
        success: "Mam to. Napiszę, żeby potwierdzić godzinę."
      },
      direct: (name) => `Napisz do mnie na ${name}`,
      disclaimer: "Odpowiadam w ciągu 24 h. Wysyłając, zgadzasz się, że użyję Twoich danych tylko do tego.",
      privacy: (owner) => `Odpowiadam w ciągu 24\u00a0h. Administratorem Twoich danych jest ${owner}. Używam ich tylko, żeby Ci odpowiedzieć, bo o to prosisz, i nikomu ich nie udostępniam. Możesz je sprawdzić, poprawić lub usunąć.`,
      privacyLink: "Polityka prywatności"
    },
    footer: {
      rights: "Wszelkie prawa zastrzeżone.",
      top: "Do góry"
    },
    notFound: {
      title: "Tej strony nie ma",
      link: "Wróć na stronę główną"
    }
  }
};
