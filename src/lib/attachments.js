// Obrazy dołączane do wiadomości, zmniejszone w przeglądarce
export const MAX_IMAGES = 3;
const SIDE = 1600;
const MAX_LENGTH = 1_200_000; // znaków base64: trzy obrazy muszą się zmieścić w jednym zapytaniu (limit Vercela: 4,5 MB)

// Mniejszy JPG jako adres data:, albo null, jeśli to nie obraz
export const readImage = async (file) => {
  const source = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = source;
    await image.decode();
    const scale = Math.min(1, SIDE / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(image.naturalWidth * scale);
    canvas.height = Math.round(image.naturalHeight * scale);
    const context = canvas.getContext('2d');
    context.fillStyle = '#fff'; // JPG nie ma przezroczystości
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    for (const quality of [0.85, 0.7, 0.55, 0.4]) {
      const url = canvas.toDataURL('image/jpeg', quality);
      if (url.length <= MAX_LENGTH) return url;
    }
    return null;
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(source);
  }
};
