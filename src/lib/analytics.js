import { callUrl, social } from '../data/data';

// Statystyki Umami (bez plików cookie). Skrypt dokłada scripts/prerender.js, gdy w data.js jest `analytics`.
// Bez niego (albo gdy ktoś go blokuje) nic się nie dzieje.
export const track = (event, data) => window.umami?.track(event, data);

// Kliknięcia, które chcemy liczyć (nazwy po hiszpańsku, bo takie widać w panelu)
const CLICKS = [
  ['a[href$="#contacto"]', 'Pedir miniatura'],
  ['a[href$="#llamada"]', 'Pedir llamada'],
  ...(callUrl ? [[`a[href="${callUrl}"]`, 'Reservar llamada']] : []),
  ...social.map(({ name, url }) => [`a[href="${url}"]`, `Abrir ${name}`]),
];

export const initTracking = () => {
  const onClick = ({ target }) => {
    const hit = CLICKS.find(([selector]) => target.closest?.(selector));
    if (hit) track(hit[1]);
  };
  document.addEventListener('click', onClick, true);
  return () => document.removeEventListener('click', onClick, true);
};
