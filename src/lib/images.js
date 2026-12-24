// Adresy miniatur w różnych rozmiarach (pliki: patrz opis w data.js)
export const small = (item) => `${item.src}-400.webp`;
export const large = (item) => `${item.src}-1600.avif`;

export const gridImage = (item) => ({
  src: `${item.src}-640.webp`,
  srcSet: `${item.src}-640.webp 640w, ${item.src}-960.webp 960w`,
});

// Suwak "antes / después" (np. "1-antes")
const COMPARE_WIDTHS = [640, 1200, 1920];
export const beforeAfterImage = (name) => ({
  src: `/antes-despues/${name}-1200.webp`,
  srcSet: COMPARE_WIDTHS.map((w) => `/antes-despues/${name}-${w}.webp ${w}w`).join(', '),
});

export const VIDEO_WIDTHS = [640, 960, 1600];

// Miniatura filmu: nasz plik albo, jeśli go nie mamy, obrazek z YouTube
// (sddefault ma czarne pasy u góry i u dołu – object-cover w kadrze 16:9 je przycina)
export const videoImage = ({ img, widths = VIDEO_WIDTHS, videoId }) => {
  if (img) return { src: `${img}-960.webp`, srcSet: widths.map((w) => `${img}-${w}.webp ${w}w`).join(', ') };
  const youtube = `https://i.ytimg.com/vi/${videoId}`;
  return { src: `${youtube}/maxresdefault.jpg`, srcSet: `${youtube}/sddefault.jpg 640w, ${youtube}/maxresdefault.jpg 1280w` };
};

// Ta sama miniatura w najmniejszym rozmiarze (na stronie głównej już wczytana w teczce)
export const videoPreview = ({ img, videoId }) => (img ? `${img}-640.webp` : `https://i.ytimg.com/vi/${videoId}/sddefault.jpg`);
