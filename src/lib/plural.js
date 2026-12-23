// Polska odmiana: 52 miniatury, ale 9 miniatur, 41 miniatur i 14 miniatur
export const miniatur = (n) => {
  const last = n % 10;
  const teen = n % 100 >= 12 && n % 100 <= 14;
  return last >= 2 && last <= 4 && !teen ? 'miniatury' : 'miniatur';
};
