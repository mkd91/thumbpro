import { translations } from '../data/translations';

const FORMSPREE_URL = "https://formspree.io/f/mykneodl";

// Maile przychodzą po hiszpańsku, niezależnie od języka, w którym pisze klient
const es = translations.es.contact;
const NO_PREFERENCE = 'Sin preferencia';

// np. "viernes 25 de diciembre"
const formatDay = (day) =>
  new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long' }).format(day).replace(',', '');
const list = (items) => new Intl.ListFormat('es', { type: 'conjunction' }).format(items) || NO_PREFERENCE;

const callDetails = ({ days, slots, topic }) => ({
  dias: list(
    days
      .map((day) => new Date(day))
      .sort((a, b) => a - b)
      .map(formatDay)
  ),
  momento: `${list([...slots].sort().map((i) => es.call.slots[i].toLowerCase()))} (hora de ${Intl.DateTimeFormat().resolvedOptions().timeZone})`,
  ...(topic && { tema: topic }),
});

// Zwraca 'success', 'error' (serwer odrzucił) albo 'connError' (brak połączenia)
export const sendContact = async ({ mode, name, email, message, call, trap, language }) => {
  const fields = {
    _subject: mode === 'call' ? `${es.tabs.call}: ${name}` : `${es.tabs.message}: ${name}`,
    name,
    email,
    ...(mode === 'call' ? callDetails(call) : { message }),
    idioma: language,
    pagina: window.location.pathname,
    _gotcha: trap, // pole niewidoczne dla ludzi; wypełniają je tylko boty, a Formspree odrzuca takie wiadomości
  };
  const body = new FormData();
  Object.entries(fields).forEach(([key, value]) => body.append(key, value));

  try {
    const response = await fetch(FORMSPREE_URL, { method: 'POST', body, headers: { Accept: 'application/json' } });
    return response.ok ? 'success' : 'error';
  } catch {
    return 'connError';
  }
};
