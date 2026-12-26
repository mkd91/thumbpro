// Funkcja serwerowa Vercel: sprawdza formularz i przekazuje go do skryptu Google (google/contacto.gs),
// który dopisuje wiersz w arkuszu i wysyła maila z obrazami.
// Adres skryptu jest tylko tutaj, więc nie widać go na stronie. Dopóki jest pusty, strona wysyła formularz na Formspree
// (patrz vite.config.js i src/lib/contact.js).
export const SHEET_URL = '';

// Pola i ich największa długość
const FIELDS = { tipo: 40, nombre: 120, email: 160, canal: 300, pedido: 80, mensaje: 5000, dias: 300, momento: 200, idioma: 5, pagina: 200 };
const MAX_IMAGES = 3;
const MAX_IMAGE = 1_250_000; // znaków base64
const EMAIL = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;
const JPG = /^\/9j\/[A-Za-z0-9+/]+={0,2}$/;

const readBody = (req) => {
  try {
    return req.body && typeof req.body === 'object' ? req.body : {};
  } catch {
    return {}; // niepoprawny JSON
  }
};

const clean = (field, value) => {
  const text = typeof value === 'string' ? value.trim() : '';
  // Tylko wiadomość może mieć kilka linii
  return (field === 'mensaje' ? text : text.replace(/\s+/g, ' ')).slice(0, FIELDS[field]);
};

export const createHandler = (sheetUrl) => async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false });
  }
  const input = readBody(req);
  if (input.web) return res.status(200).json({ ok: true }); // bot wypełnił ukryte pole: udajemy, że się udało

  const data = Object.fromEntries(Object.keys(FIELDS).map((field) => [field, clean(field, input[field])]));
  const imagenes = Array.isArray(input.imagenes) ? input.imagenes.slice(0, MAX_IMAGES) : [];
  const isImage = (image) => typeof image === 'string' && image.length <= MAX_IMAGE && JPG.test(image);
  if (!data.nombre || !EMAIL.test(data.email) || !imagenes.every(isImage)) return res.status(400).json({ ok: false });
  if (!sheetUrl) return res.status(503).json({ ok: false });

  try {
    const response = await fetch(sheetUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...data, imagenes }),
      signal: AbortSignal.timeout(25_000),
    });
    const result = await response.json(); // przy błędzie Google odsyła stronę HTML, więc trafiamy do catch
    if (!result.ok) throw new Error(result.error);
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('contact:', error.message);
    return res.status(502).json({ ok: false });
  }
};

export default createHandler(SHEET_URL);
