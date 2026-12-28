import React, { useCallback, useRef, useState } from 'react';
import { Roll } from './UI';
import Lightbox from './Lightbox';
import { games } from '../data/games';
import { niches } from '../data/niches';
import { useLanguage } from '../context/LanguageContext';
import { gridImage } from '../lib/images';

const topicOf = ({ niche, game }) => games[game] ?? niches[niche];

// Siatka miniatur z podglądem. `first` – tyle widać przed kliknięciem "Ver todas". `swapped` – podmieniona po kliknięciu
// w zakładkę: pojawia się od razu, bez czekania na przewijanie. `slots` – do tylu miejsc dopełniają ją puste (kopia próbna).
const Gallery = ({ items: all, first = 18, swapped = false, slots = 0 }) => {
  const { language, t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);
  const gridRef = useRef(null);
  const byKeyboard = useRef(false); // otwarte z klawiatury – po zamknięciu fokus wraca na miniaturę

  const items = expanded ? all : all.slice(0, first);
  const altFor = useCallback((item) => topicOf(item)[language].alt, [language]);
  const labelFor = useCallback((item) => topicOf(item).name[language], [language]);
  const empty = Math.max(0, slots - items.length);

  const getThumb = useCallback((id) => gridRef.current?.querySelector(`[data-thumb="${id}"]`), []);
  const closeLightbox = useCallback(
    (id) => {
      setOpenIndex(null);
      if (byKeyboard.current) getThumb(id)?.focus({ preventScroll: true });
    },
    [getThumb]
  );
  // W podglądzie można dojść dalej niż pierwsze rzędy – wtedy siatka się rozwija, żeby było dokąd wrócić
  const onReach = useCallback(
    (i) => {
      if (i >= first) setExpanded(true);
    },
    [first]
  );

  return (
    <>
      <ul ref={gridRef} className="gallery grid grid-cols-2 gap-2.5 sm:gap-4 md:gap-5 lg:grid-cols-3">
        {items.map((item, i) => (
          <li
            key={item.id}
            // Pierwsze rzędy wchodzą przy przewijaniu, reszta (po kliknięciu "Ver todas" albo w zakładkę) od razu
            {...(i < first && !swapped && { 'data-reveal': '' })}
            className={i >= first || swapped ? "animate-fade" : undefined}
            style={i >= first || swapped ? { animationDelay: `${((i % first) % 12) * 35}ms` } : { '--d': `${(i % 3) * 70}ms` }}
          >
            <button
              data-thumb={item.id}
              onClick={(e) => {
                byKeyboard.current = e.detail === 0;
                setOpenIndex(i);
              }}
              aria-label={`${t.portfolio.open}: ${labelFor(item)}`}
              className="group block w-full overflow-hidden rounded-[12px] bg-ink-800 transition duration-500 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal md:rounded-[18px] [@media(pointer:fine)]:hover:-translate-y-1.5 [@media(pointer:fine)]:hover:shadow-thumb"
            >
              <img
                {...gridImage(item)}
                sizes="(min-width: 1200px) 365px, (min-width: 1024px) 31vw, 47vw"
                alt={altFor(item)}
                loading="lazy"
                className="aspect-video w-full object-cover"
              />
            </button>
          </li>
        ))}
        {Array.from({ length: empty }, (_, i) => (
          <li key={`empty-${i}`} className="grid aspect-video animate-fade place-items-center rounded-[12px] border border-dashed border-paper/25 px-3 text-center text-[13px] text-paper-mute md:rounded-[18px] md:text-[15px]">
            Aquí va tu miniatura
          </li>
        ))}
      </ul>

      {items.length < all.length && (
        <div className="mt-10 flex justify-center md:mt-12">
          <button onClick={() => setExpanded(true)} className="btn-ghost">
            <Roll>{t.portfolio.showAll}</Roll>
          </button>
        </div>
      )}

      {openIndex !== null && (
        <Lightbox
          items={all}
          startIndex={openIndex}
          getThumb={getThumb}
          altFor={altFor}
          labelFor={labelFor}
          onReach={onReach}
          onClose={closeLightbox}
          t={t}
        />
      )}
    </>
  );
};

export default Gallery;
