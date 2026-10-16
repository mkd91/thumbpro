// Rozbija "11.2%", "315K", "2.8M", "5000+" na części do animowanego odliczania.
// Wartości, których nie da się sensownie odliczać (np. "24–48h"), zwracają null.
export const parseCount = (value) => {
  const m = String(value).match(/^([^\d]*)(\d+(?:\.\d+)?)([+%KM]*)$/);
  if (!m) return null;
  return { prefix: m[1], number: parseFloat(m[2]), decimals: (m[2].split('.')[1] || '').length, suffix: m[3] };
};

// Wartość pośrednia: część `t` (0–1) liczby docelowej, w tym samym formacie
export const formatCount = (parsed, t) =>
  `${parsed.prefix}${(parsed.number * t).toFixed(parsed.decimals)}${parsed.suffix}`;
