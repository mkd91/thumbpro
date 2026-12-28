import React, { useCallback, useRef, useState } from 'react';
import { Roll } from './UI';
import Lightbox from './Lightbox';
import { games } from '../data/games';
import { niches } from '../data/niches';
import { useLanguage } from '../context/LanguageContext';
import { STEP } from '../data/data';
import { gridImage } from '../lib/images';

const topicOf = ({ niche, game }) => games[game] ?? niches[niche];

// Siatka miniatur z podglądem. Pokazuje `STEP` pierwszych, a przycisk pod nią dokłada po tyle samo. `swapped` – podmieniona
// po kliknięciu w zakładkę: pojawia się od razu, bez czekania na przewijanie. `slots` – do tylu miejsc dopełniają ją puste, z linkiem do kontaktu.
const Gallery = ({ items: all, swapped = false, slots = 0 }) => {
  const { language, t } = useLanguage();
  const [shown, setShown] = useState(STEP);
  const [openIndex, setOpenIndex] = useState(null);
  const gridRef = useRef(null);
  const byKeyboard = useRef(false); // otwarte z klawiatury – po zamknięciu fokus wraca na miniaturę

  const items = all.slice(0, shown);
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
  const onReach = useCallback((i) => setShown((n) => Math.max(n, Math.ceil((i + 1) / STEP) * STEP)), []);

  return (
    <>
      <ul ref={gridRef} className="gallery grid grid-cols-2 gap-2 sm:gap-3 md:gap-4 lg:grid-cols-3">
        {items.map((item, i) => (
          <li
            key={item.id}
            // Pierwsze rzędy wchodzą przy przewijaniu, reszta (po kliknięciu "Cargar más" albo w zakładkę) od razu
            {...(i < STEP && !swapped && { 'data-reveal': '' })}
            className={i >= STEP || swapped ? "animate-fade" : undefined}
            style={i >= STEP || swapped ? { animationDelay: `${(i % STEP) * 35}ms` } : undefined}
          >
            <button
              data-thumb={item.id}
              onClick={(e) => {
                byKeyboard.current = e.detail === 0;
                setOpenIndex(i);
              }}
              aria-label={`${t.portfolio.open}: ${labelFor(item)}`}
              className="thumb group block w-full rounded-[10px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal md:rounded-[16px]"
            >
              <img
                {...gridImage(item)}
                sizes="(min-width: 1200px) 365px, (min-width: 1024px) 31vw, 47vw"
                alt={altFor(item)}
                loading="lazy"
                className="aspect-video w-full rounded-[inherit] bg-ink-800 object-cover"
              />
            </button>
          </li>
        ))}
        {Array.from({ length: empty }, (_, i) => (
          <li key={`empty-${i}`} {...(swapped ? { className: "animate-fade" } : { 'data-reveal': '' })}>
            <a href="#contacto" className="grid aspect-video place-items-center rounded-[10px] border border-dashed border-paper/25 px-3 text-center text-[13px] font-medium text-paper-dim transition-colors duration-300 hover:border-signal hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal md:rounded-[16px] md:text-[15px]">
              {t.portfolio.empty}
            </a>
          </li>
        ))}
      </ul>

      {items.length < all.length && (
        <div data-reveal style={{ '--dy': '20px' }} className="mt-8 flex justify-center md:mt-12">
          <button onClick={() => setShown(shown + STEP)} className="btn-ghost px-7">
            <Roll>{t.portfolio.more}</Roll>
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
