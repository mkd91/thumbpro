import React, { useCallback, useRef, useState } from 'react';
import { Roll } from './UI';
import Lightbox from './Lightbox';
import { games } from '../data/games';
import { useLanguage } from '../context/LanguageContext';
import { gridImage } from '../lib/images';

// Siatka miniatur z podglądem. `first` – tyle widać przed kliknięciem "Ver las 52".
const Gallery = ({ items: all, first = 18 }) => {
  const { language, t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);
  const gridRef = useRef(null);
  const byKeyboard = useRef(false); // otwarte z klawiatury – po zamknięciu fokus wraca na miniaturę

  const items = expanded ? all : all.slice(0, first);
  const altFor = useCallback((item) => games[item.game][language].alt, [language]);
  const labelFor = useCallback((item) => games[item.game].name[language], [language]);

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
            // Pierwsze rzędy wchodzą przy przewijaniu, reszta (po kliknięciu "Ver las 52") od razu
            {...(i < first && { 'data-reveal': '' })}
            className={i >= first ? "animate-fade" : undefined}
            style={i >= first ? { animationDelay: `${((i - first) % 12) * 40}ms` } : { '--d': `${(i % 3) * 70}ms` }}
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
      </ul>

      {items.length < all.length && (
        <div className="mt-10 flex justify-center md:mt-12">
          <button onClick={() => setExpanded(true)} className="btn-ghost">
            <Roll>{t.portfolio.showAll(all.length)}</Roll>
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
