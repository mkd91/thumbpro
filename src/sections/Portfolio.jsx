import React, { useCallback, useRef, useState } from 'react';
import { Section, SectionHeader, cn } from '../components/UI';
import GameLinks from '../components/GameLinks';
import Lightbox from '../components/Lightbox';
import { galleries, homeSelection } from '../data/data';
import { games } from '../data/games';
import { useLanguage } from '../context/LanguageContext';
import { gridImage } from '../lib/images';

const FIRST = 18; // tyle miniatur widać na stronie gry przed kliknięciem "Ver las 52"

// Strona główna: wybór z wszystkich gier. Strona gry: cała jej galeria.
const Portfolio = ({ game }) => {
  const { language, t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);
  const [activeId, setActiveId] = useState(null); // miniatura "pożyczona" przez podgląd – ukryta w siatce
  const gridRef = useRef(null);

  const all = game ? galleries[game] : homeSelection;
  const items = expanded ? all : all.slice(0, FIRST);
  const altFor = useCallback((item) => games[item.game][language].alt, [language]);
  const labelFor = useCallback((item) => games[item.game].name[language], [language]);

  const getThumb = useCallback((id) => gridRef.current?.querySelector(`[data-thumb="${id}"]`), []);
  const closeLightbox = useCallback(() => {
    setOpenIndex(null);
    setActiveId(null);
  }, []);

  return (
    <Section id="trabajos" className={game ? undefined : "border-t border-ink-700"}>
      <div className="container-site">
        <SectionHeader
          title={game ? games[game][language].gallery(all.length) : t.portfolio.title}
          note={game ? undefined : t.portfolio.note}
          className="mb-8 md:mb-10"
        />

        <GameLinks className="mb-8" />

        <ul ref={gridRef} className="group/grid grid grid-cols-2 gap-2 sm:gap-3 md:gap-4 lg:grid-cols-3">
          {items.map((item, i) => (
            <li
              key={item.id}
              className={cn(
                "transition-opacity duration-500 [@media(pointer:fine)]:group-hover/grid:opacity-45 [@media(pointer:fine)]:hover:!opacity-100",
                i >= FIRST && "animate-fade"
              )}
              style={i >= FIRST ? { animationDelay: `${((i - FIRST) % 12) * 40}ms` } : undefined}
            >
              <button
                data-thumb={item.id}
                onClick={() => {
                  setActiveId(item.id);
                  setOpenIndex(i);
                }}
                aria-label={`${t.portfolio.open}: ${labelFor(item)}`}
                className={cn(
                  "group relative block w-full overflow-hidden rounded-lg bg-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal",
                  activeId === item.id && "invisible"
                )}
              >
                <img
                  {...gridImage(item)}
                  sizes="(min-width: 1320px) 410px, (min-width: 1024px) 31vw, 47vw"
                  alt={altFor(item)}
                  loading="lazy"
                  className="aspect-video w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.9,0.1,1)] group-hover:scale-[1.04]"
                />
              </button>
            </li>
          ))}
        </ul>

        {items.length < all.length && (
          <div className="mt-10 flex justify-center">
            <button onClick={() => setExpanded(true)} className="btn-ghost">
              {t.portfolio.showAll(all.length)}
            </button>
          </div>
        )}
      </div>

      {openIndex !== null && (
        <Lightbox
          items={all}
          startIndex={openIndex}
          getThumb={getThumb}
          altFor={altFor}
          labelFor={labelFor}
          onIndexChange={setActiveId}
          onClose={closeLightbox}
          t={t}
        />
      )}
    </Section>
  );
};

export default Portfolio;
