import { analytics, callUrl } from './data';
import { titular } from './titular';

// Strony "Aviso legal" i "Política de privacidad". Dane właściciela są w titular.js; dopóki czegoś w nich brakuje, tych stron nie ma.
// Sekcja: akapity to teksty, listy to tablice, a linki są pod nimi. Usługi, których strona jeszcze nie używa, nie są wymienione.
export const LEGAL = ['notice', 'privacy'];
export const LEGAL_SLUG = {
  notice: { es: 'aviso-legal', en: 'legal-notice', pl: 'nota-prawna' },
  privacy: { es: 'privacidad', en: 'privacy', pl: 'prywatnosc' },
};

const { nombre, nif, domicilio, email } = titular;
const HAS_SHEET = import.meta.env.HAS_SHEET;

const AEPD = { label: 'www.aepd.es', url: 'https://www.aepd.es' };
const YOUTUBE_TERMS = 'https://www.youtube.com/t/terms';
const GOOGLE_PRIVACY = 'https://policies.google.com/privacy';

export const legal = {
  es: {
    updated: 'Última actualización: diciembre de 2026',
    notice: {
      title: 'Aviso legal',
      sections: [
        { title: 'Titular de la web', body: [[`Nombre: ${nombre}`, 'Nombre comercial: ThumbPro+', `NIF: ${nif}`, `Domicilio: ${domicilio}`, `Email: ${email}`]] },
        {
          title: 'Qué es esta web',
          body: ['En thumbpro.es enseño mi trabajo como diseñador de miniaturas de YouTube. Puedes pedir información, reservar una llamada y usar gratis un simulador de miniaturas. Escribirme no te compromete a nada.'],
        },
        { title: 'Uso de la web', body: ['Puedes navegar por ella libremente. No está permitido usarla para enviar contenido ilegal, hacerse pasar por otra persona o dificultar su funcionamiento.'] },
        {
          title: 'Propiedad intelectual',
          body: [
            'El diseño, los textos y el código de la web son de ThumbPro+. Las miniaturas se enseñan como ejemplo de trabajos hechos para cada canal: los derechos son de sus titulares y no se pueden copiar ni reutilizar sin permiso.',
            'Los juegos, personajes, logos y marcas que aparecen son de sus dueños. ThumbPro+ no está afiliado a YouTube, a Google ni a las empresas de esos juegos.',
          ],
        },
        {
          title: 'Datos de YouTube',
          body: ['Las visitas y los suscriptores que ves aquí se piden a YouTube con sus servicios de API (YouTube API Services) y pueden tardar unas horas en actualizarse. Al usar la web aceptas también las condiciones de YouTube.'],
          links: [{ label: 'Condiciones del servicio de YouTube', url: YOUTUBE_TERMS }],
        },
        { title: 'Enlaces a otras webs', body: ['La web enlaza a servicios como YouTube, X o Google Calendar. No los controlo y no respondo de su contenido.'] },
        { title: 'Ley aplicable', body: ['Se aplica la ley española. Si contratas como consumidor, conservas los derechos y los juzgados que te reconoce la ley del lugar donde vives.'] },
      ],
    },
    privacy: {
      title: 'Política de privacidad',
      sections: [
        { title: 'Responsable de tus datos', body: [[`${nombre} (ThumbPro+)`, `NIF: ${nif}`, `Domicilio: ${domicilio}`, `Email: ${email}`]] },
        {
          title: 'Qué datos uso y para qué',
          body: [
            'Si rellenas el formulario: tu nombre, tu email, tu canal, lo que escribas y las imágenes que adjuntes, además del idioma y la página desde la que escribes. Los uso para contestarte y prepararte un presupuesto.',
            callUrl
              ? 'Si reservas una llamada: los datos que pongas en la página de reservas de Google Calendar, para hablar contigo a esa hora.'
              : 'Si pides una llamada: también los días y el momento que te van bien, para acordar la hora contigo.',
            'Necesito tu nombre, tu email y tu mensaje para poder contestarte. Lo demás es opcional.',
          ],
        },
        {
          title: 'Por qué puedo usarlos',
          body: ['Porque me pides información o un presupuesto antes de contratar (artículo 6.1.b del RGPD). Si acabas siendo cliente, también para cumplir lo acordado y mis obligaciones fiscales (artículo 6.1, letras b y c).'],
        },
        {
          title: 'Cuánto tiempo los guardo',
          body: ['Si no llegamos a trabajar juntos, un año como máximo desde el último mensaje. Si eres cliente, mientras trabajemos juntos y después el tiempo que exigen las leyes fiscales y mercantiles.'],
        },
        {
          title: 'Quién más los recibe',
          body: [
            'No vendo tus datos ni los cedo a nadie. Estos servicios los reciben porque la web funciona con ellos:',
            [
              ...(HAS_SHEET ? ['Google: hoja de contactos, email y calendario'] : ['Google: email y calendario', 'Formspree: envío del formulario']),
              'Vercel: alojamiento de la web',
              ...(analytics ? ['Umami: estadísticas de visitas'] : []),
            ],
            'Algunos pueden tratarlos fuera de la Unión Europea, sobre todo en Estados Unidos, con las garantías que exige el RGPD: el Marco de Privacidad de Datos UE-EE. UU. o cláusulas contractuales tipo.',
          ],
        },
        {
          title: 'Cookies y estadísticas',
          body: [
            'Esta web no usa cookies. Tu navegador guarda si prefieres el modo claro u oscuro, el idioma y los ajustes del simulador; nada de eso sale de tu dispositivo, y las miniaturas que pruebas en el simulador tampoco.',
            ...(analytics
              ? ['Cuento las visitas con Umami, sin cookies y sin identificarte: qué página se ve, desde qué web se llega, el país, el navegador y el tipo de dispositivo. Lo hago por mi interés legítimo en saber si la web funciona (artículo 6.1.f del RGPD).']
              : []),
            'Algunas imágenes y las cifras de los canales vienen de YouTube (YouTube API Services). Al cargar esas imágenes, Google recibe tu dirección IP.',
          ],
          links: [{ label: 'Política de privacidad de Google', url: GOOGLE_PRIVACY }],
        },
        {
          title: 'Tus derechos',
          body: [
            `Puedes pedirme ver tus datos, corregirlos, borrarlos, limitar su uso, oponerte a él o llevártelos a otro servicio. Escríbeme a ${email} y te contesto en un mes como máximo.`,
            'Si crees que no los he tratado bien, puedes reclamar ante la Agencia Española de Protección de Datos.',
          ],
          links: [AEPD],
        },
      ],
    },
  },
  en: {
    updated: 'Last updated: December 2026',
    notice: {
      title: 'Legal notice',
      sections: [
        { title: 'Who runs this site', body: [[`Name: ${nombre}`, 'Trading name: ThumbPro+', `Spanish tax ID (NIF): ${nif}`, `Address: ${domicilio}`, `Email: ${email}`]] },
        {
          title: 'What this site is',
          body: ['On thumbpro.es I show my work as a YouTube thumbnail designer. You can ask for information, book a call and use a free thumbnail simulator. Writing to me commits you to nothing.'],
        },
        { title: 'Using the site', body: ['You can browse it freely. You may not use it to send illegal content, impersonate someone else or disrupt the site.'] },
        {
          title: 'Intellectual property',
          body: [
            'The design, texts and code of this site belong to ThumbPro+. Thumbnails are shown as examples of work made for each channel: the rights belong to their owners, and they may not be copied or reused without permission.',
            'The games, characters, logos and trademarks shown belong to their owners. ThumbPro+ is not affiliated with YouTube, Google or the companies behind those games.',
          ],
        },
        {
          title: 'YouTube data',
          body: ['The views and subscribers shown here come from YouTube through YouTube API Services and may take a few hours to update. By using this site you also agree to YouTube’s terms.'],
          links: [{ label: 'YouTube Terms of Service', url: YOUTUBE_TERMS }],
        },
        { title: 'Links to other sites', body: ['The site links to services such as YouTube, X and Google Calendar. I don’t control them and am not responsible for their content.'] },
        { title: 'Applicable law', body: ['Spanish law applies. If you hire me as a consumer, you keep the rights and courts granted by the law of the place where you live.'] },
      ],
    },
    privacy: {
      title: 'Privacy policy',
      sections: [
        { title: 'Your data controller', body: [[`${nombre} (ThumbPro+)`, `Spanish tax ID (NIF): ${nif}`, `Address: ${domicilio}`, `Email: ${email}`]] },
        {
          title: 'What data I use and why',
          body: [
            'If you fill in the form: your name, email, channel, whatever you write and the images you attach, plus the language and page you write from. I use them to answer you and prepare a quote.',
            callUrl
              ? 'If you book a call: the details you enter on the Google Calendar booking page, so we can talk at that time.'
              : 'If you request a call: also the days and time that suit you, so we can agree when to talk.',
            'I need your name, email and message to answer you. Everything else is optional.',
          ],
        },
        {
          title: 'Why I can use it',
          body: ['Because you ask me for information or a quote before hiring me (Article 6(1)(b) GDPR). If you become a client, also to deliver what we agreed and meet my tax obligations (Article 6(1)(b) and (c)).'],
        },
        {
          title: 'How long I keep it',
          body: ['If we don’t end up working together, one year at most from the last message. If you are a client, for as long as we work together and then for the time tax and commercial law require.'],
        },
        {
          title: 'Who else receives it',
          body: [
            'I don’t sell your data or share it with anyone. These services receive it because the site runs on them:',
            [
              ...(HAS_SHEET ? ['Google: contact sheet, email and calendar'] : ['Google: email and calendar', 'Formspree: form delivery']),
              'Vercel: website hosting',
              ...(analytics ? ['Umami: visitor statistics'] : []),
            ],
            'Some may process it outside the European Union, mostly in the United States, with the safeguards the GDPR requires: the EU-US Data Privacy Framework or standard contractual clauses.',
          ],
        },
        {
          title: 'Cookies and statistics',
          body: [
            'This site uses no cookies. Your browser remembers light or dark mode, the language and the simulator settings; none of that leaves your device, and neither do the thumbnails you try in the simulator.',
            ...(analytics
              ? ['I count visits with Umami, without cookies and without identifying you: which page is viewed, which site you came from, country, browser and device type. I do it because of my legitimate interest in knowing whether the site works (Article 6(1)(f) GDPR).']
              : []),
            'Some images and the channel figures come from YouTube (YouTube API Services). When those images load, Google receives your IP address.',
          ],
          links: [{ label: 'Google Privacy Policy', url: GOOGLE_PRIVACY }],
        },
        {
          title: 'Your rights',
          body: [
            `You can ask me to see, correct or delete your data, to restrict its use, object to it or take it to another service. Write to ${email} and I’ll answer within a month.`,
            'If you think I haven’t handled it properly, you can complain to the Spanish data protection authority.',
          ],
          links: [AEPD],
        },
      ],
    },
  },
  pl: {
    updated: 'Ostatnia aktualizacja: grudzień 2026',
    notice: {
      title: 'Nota prawna',
      sections: [
        { title: 'Właściciel strony', body: [[`Imię i nazwisko: ${nombre}`, 'Nazwa handlowa: ThumbPro+', `Hiszpański numer podatkowy (NIF): ${nif}`, `Adres: ${domicilio}`, `E-mail: ${email}`]] },
        {
          title: 'Czym jest ta strona',
          body: ['Na thumbpro.es pokazuję swoje prace jako projektant miniatur na YouTube. Możesz poprosić o informacje, zarezerwować rozmowę i za darmo korzystać z symulatora miniatur. Napisanie do mnie do niczego nie zobowiązuje.'],
        },
        { title: 'Korzystanie ze strony', body: ['Możesz ją swobodnie przeglądać. Nie wolno używać jej do wysyłania nielegalnych treści, podszywania się pod inną osobę ani utrudniania jej działania.'] },
        {
          title: 'Własność intelektualna',
          body: [
            'Projekt, teksty i kod strony należą do ThumbPro+. Miniatury są przykładami prac wykonanych dla poszczególnych kanałów: prawa należą do ich właścicieli i nie wolno ich kopiować ani używać bez zgody.',
            'Gry, postacie, logotypy i znaki towarowe należą do ich właścicieli. ThumbPro+ nie jest powiązane z YouTube, Google ani z firmami, które stworzyły te gry.',
          ],
        },
        {
          title: 'Dane z YouTube',
          body: ['Wyświetlenia i subskrypcje pochodzą z YouTube, z usług YouTube API Services, i mogą odświeżać się z kilkugodzinnym opóźnieniem. Korzystając ze strony, akceptujesz także warunki YouTube.'],
          links: [{ label: 'Warunki korzystania z YouTube', url: YOUTUBE_TERMS }],
        },
        { title: 'Linki do innych stron', body: ['Strona prowadzi do serwisów takich jak YouTube, X czy Google Calendar. Nie mam na nie wpływu i nie odpowiadam za ich treść.'] },
        { title: 'Prawo właściwe', body: ['Obowiązuje prawo hiszpańskie. Jeśli zamawiasz jako konsument, zachowujesz prawa i sądy, które przysługują Ci według prawa miejsca zamieszkania.'] },
      ],
    },
    privacy: {
      title: 'Polityka prywatności',
      sections: [
        { title: 'Administrator danych', body: [[`${nombre} (ThumbPro+)`, `Hiszpański numer podatkowy (NIF): ${nif}`, `Adres: ${domicilio}`, `E-mail: ${email}`]] },
        {
          title: 'Jakich danych używam i po co',
          body: [
            'Gdy wypełniasz formularz: imię, e-mail, kanał, treść wiadomości i dołączone obrazy, a także język i stronę, z której piszesz. Używam ich, żeby Ci odpowiedzieć i przygotować wycenę.',
            callUrl
              ? 'Gdy rezerwujesz rozmowę: dane wpisane na stronie rezerwacji Google Calendar, żeby porozmawiać o wybranej godzinie.'
              : 'Gdy prosisz o rozmowę: także dni i pora, które Ci pasują, żeby ustalić godzinę.',
            'Imienia, e-maila i wiadomości potrzebuję, żeby odpowiedzieć. Reszta jest opcjonalna.',
          ],
        },
        {
          title: 'Dlaczego mogę ich używać',
          body: ['Ponieważ prosisz mnie o informacje lub wycenę przed zawarciem umowy (art. 6 ust. 1 lit. b RODO). Jeśli zostaniesz klientem, także po to, żeby wykonać to, co ustalimy, i wypełnić obowiązki podatkowe (art. 6 ust. 1 lit. b i c).'],
        },
        {
          title: 'Jak długo je przechowuję',
          body: ['Jeśli nie zaczniemy współpracy, najwyżej rok od ostatniej wiadomości. Jeśli jesteś klientem, przez czas współpracy, a potem tak długo, jak wymagają przepisy podatkowe i handlowe.'],
        },
        {
          title: 'Kto jeszcze je otrzymuje',
          body: [
            'Nie sprzedaję Twoich danych i nikomu ich nie przekazuję. Otrzymują je usługi, na których działa strona:',
            [
              ...(HAS_SHEET ? ['Google: arkusz kontaktów, poczta i kalendarz'] : ['Google: poczta i kalendarz', 'Formspree: wysyłka formularza']),
              'Vercel: hosting strony',
              ...(analytics ? ['Umami: statystyki odwiedzin'] : []),
            ],
            'Niektóre mogą przetwarzać dane poza Unią Europejską, głównie w Stanach Zjednoczonych, z zabezpieczeniami wymaganymi przez RODO: Ramy ochrony danych UE–USA lub standardowe klauzule umowne.',
          ],
        },
        {
          title: 'Pliki cookie i statystyki',
          body: [
            'Ta strona nie używa plików cookie. Przeglądarka zapamiętuje tryb jasny lub ciemny, język i ustawienia symulatora; nic z tego nie opuszcza Twojego urządzenia, podobnie jak miniatury sprawdzane w symulatorze.',
            ...(analytics
              ? ['Odwiedziny liczę w Umami, bez plików cookie i bez identyfikowania Cię: oglądana strona, źródło wejścia, kraj, przeglądarka i typ urządzenia. Robię to w prawnie uzasadnionym interesie, żeby wiedzieć, czy strona działa (art. 6 ust. 1 lit. f RODO).']
              : []),
            'Część obrazów i liczby kanałów pochodzą z YouTube (YouTube API Services). Gdy te obrazy się ładują, Google otrzymuje Twój adres IP.',
          ],
          links: [{ label: 'Polityka prywatności Google', url: GOOGLE_PRIVACY }],
        },
        {
          title: 'Twoje prawa',
          body: [
            `Możesz poprosić o wgląd w swoje dane, ich poprawienie, usunięcie, ograniczenie użycia lub przeniesienie, a także sprzeciwić się ich użyciu. Napisz na ${email}, odpowiem najpóźniej w ciągu miesiąca.`,
            'Jeśli uważasz, że Twoje dane są przetwarzane niewłaściwie, możesz złożyć skargę do hiszpańskiego organu ochrony danych.',
          ],
          links: [AEPD],
        },
      ],
    },
  },
};
