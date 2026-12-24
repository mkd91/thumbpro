// Pliki z miniaturami. Nic nie wychodzi poza przeglądarkę.

// Miniatura gotowa do pokazania albo null, jeśli plik nie jest obrazem
export const readImage = async (file) => {
  const url = URL.createObjectURL(file);
  const image = new Image();
  image.src = url;
  try {
    await image.decode();
    return { url, name: file.name, bytes: file.size, width: image.naturalWidth, height: image.naturalHeight };
  } catch {
    URL.revokeObjectURL(url);
    return null;
  }
};

// Pola, które warto pamiętać do następnego razu
const KEY = 'simulator';
export const loadSettings = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? {};
  } catch {
    return {};
  }
};
export const saveSettings = (settings) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    // ignorujemy
  }
};
