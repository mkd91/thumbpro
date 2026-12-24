// Rozbija "5000+", "1,2 M", "636 tys." na części do animowanego odliczania.
// Wartości, których nie da się sensownie odliczać (np. "24–48h"), zwracają null.
export const parseCount = (value) => {
  const m = String(value).match(/^([^\d]*)(\d+)(?:([.,])(\d+))?([^\d]*)$/);
  if (!m) return null;
  const [, prefix, integer, separator = '.', fraction = '', suffix] = m;
  return { prefix, number: parseFloat(`${integer}.${fraction || 0}`), decimals: fraction.length, separator, suffix };
};

// Wartość pośrednia: część `t` (0–1) liczby docelowej, w tym samym formacie
export const formatCount = ({ prefix, number, decimals, separator, suffix }, t) =>
  `${prefix}${(number * t).toFixed(decimals).replace('.', separator)}${suffix}`;

// Skróty jak na YouTube w danym języku. Twarda spacja, żeby liczba nie oddzielała się od jednostki.
const UNITS = {
  es: { million: ' M', thousand: ' K', separator: ',' },
  en: { million: 'M', thousand: 'K', separator: '.' },
  pl: { million: ' mln', thousand: ' tys.', separator: ',' },
};

// Ucina tak jak YouTube, nie zaokrągla w górę: 1 288 743 -> "1,2 M"
const cut = (n, unit, decimals, separator) => {
  const factor = 10 ** decimals;
  return String(Math.floor((n / unit) * factor + 1e-9) / factor).replace('.', separator);
};

const compact = (n, language, thousandDecimals) => {
  const { million, thousand, separator } = UNITS[language];
  if (n >= 1e6) return cut(n, 1e6, n < 1e7 ? 1 : 0, separator) + million;
  if (n >= 1e3) return cut(n, 1e3, thousandDecimals, separator) + thousand;
  return String(n);
};

// Pełna liczba, zapisana jak w danym języku: 1200 -> "1.200", "1,200" i "1200" (po polsku odstęp dopiero od pięciu cyfr)
const GROUP = { es: '.', en: ',', pl: '\u00a0' };
export const formatWhole = (n, language) =>
  language === 'pl' && n < 1e4 ? String(n) : String(n).replace(/\B(?=(\d{3})+$)/g, GROUP[language]);

// Wyświetlenia: 636 300 -> "636 K"
export const formatViews = (n, language) => compact(n, language, n < 1e4 ? 1 : 0);
// Subskrypcje: 89 900 -> "89,9 K"
export const formatSubscribers = (n, language) => compact(n, language, n < 1e5 ? 1 : 0);
