import { track } from './analytics';
import { translations } from '../data/translations';

// Formularz trafia do arkusza Google i na maila (api/contact.js + google/contacto.gs).
// Dopóki w api/contact.js nie ma adresu arkusza, wiadomości idą jak dotąd na Formspree, bez obrazów.
export const HAS_SHEET = import.meta.env.HAS_SHEET;
const FORMSPREE_URL = 'https://formspree.io/f/mykneodl';

// Wiadomości przychodzą po hiszpańsku, niezależnie od języka, w którym pisze klient
const { contact: es, services } = translations.es;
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
  mensaje: topic,
});

// np. "Growth: 10 miniaturas al mes"
const planLabel = (plan) => {
  if (!plan) return '';
  return services[plan] ? `${services[plan].title}: ${services[plan].features[0]}` : es.form.otherPlan;
};

const toSheet = (data, images, trap) =>
  fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...data, imagenes: images.map((url) => url.split(',')[1]), web: trap }),
  });

const toFormspree = (data, trap) => {
  const body = new FormData();
  body.append('_subject', `${data.tipo}: ${data.nombre}`);
  Object.entries(data).forEach(([field, value]) => value && body.append(field, value));
  body.append('_gotcha', trap);
  return fetch(FORMSPREE_URL, { method: 'POST', body, headers: { Accept: 'application/json' } });
};

// Zwraca 'success', 'error' (serwer odrzucił) albo 'connError' (brak połączenia).
// `trap` to pole niewidoczne dla ludzi: wypełniają je tylko boty.
export const sendContact = async ({ mode, name, email, channel, plan, message, images, call, trap, language }) => {
  const data = {
    tipo: es.tabs[mode],
    nombre: name,
    email,
    ...(mode === 'call' ? callDetails(call) : { canal: channel, pedido: planLabel(plan), mensaje: message }),
    idioma: language,
    pagina: window.location.pathname,
  };

  try {
    const response = await (HAS_SHEET ? toSheet(data, mode === 'call' ? [] : images, trap) : toFormspree(data, trap));
    if (!response.ok) return 'error';
    track('Formulario enviado', { tipo: data.tipo, ...(data.pedido && { pedido: data.pedido }) });
    return 'success';
  } catch {
    return 'connError';
  }
};
