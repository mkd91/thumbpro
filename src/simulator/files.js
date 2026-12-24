// Pliki z miniaturami. Nic nie wychodzi poza przeglądarkę.

// Przekazanie pliku ze strony głównej do symulatora (to dwie osobne strony, więc plik czeka w IndexedDB)
let waiting = null;

const store = async (mode, action) => {
  const db = await new Promise((resolve, reject) => {
    const request = indexedDB.open('simulator', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('files');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  try {
    return await new Promise((resolve, reject) => {
      const request = action(db.transaction('files', mode).objectStore('files'));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } finally {
    db.close();
  }
};

export const keepFiles = async (files) => {
  waiting = [...files];
  await store('readwrite', (s) => s.put(waiting, 'next')).catch(() => {});
};

export const takeFiles = async () => {
  const files = waiting ?? (await store('readonly', (s) => s.get('next')).catch(() => null));
  waiting = null;
  if (files) await store('readwrite', (s) => s.delete('next')).catch(() => {});
  return files ?? [];
};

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
