// Adresy miniatur w różnych rozmiarach (pliki: patrz opis w data.js)
export const small = (item) => `${item.src}-400.webp`;
export const large = (item) => `${item.src}-1600.avif`;

export const gridImage = (item) => ({
  src: `${item.src}-640.webp`,
  srcSet: `${item.src}-640.webp 640w, ${item.src}-960.webp 960w`,
});

// Miniatura filmu: nasz plik albo, jeśli go nie mamy, obrazek z YouTube
// (sddefault ma czarne pasy u góry i u dołu – object-cover w kadrze 16:9 je przycina)
export const videoImage = ({ img, videoId }) => {
  if (img) {
    return { src: `${img}-960.webp`, srcSet: [640, 960, 1600].map((w) => `${img}-${w}.webp ${w}w`).join(', ') };
  }
  const youtube = `https://i.ytimg.com/vi/${videoId}`;
  return { src: `${youtube}/maxresdefault.jpg`, srcSet: `${youtube}/sddefault.jpg 640w, ${youtube}/maxresdefault.jpg 1280w` };
};
