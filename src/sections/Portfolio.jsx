import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { Section, SectionHeader, cn } from '../components/UI';
import Lightbox from '../components/Lightbox';
import { allProjects } from '../data/data';
import { useLanguage } from '../context/LanguageContext';

const PAGE_SIZE = 12;
const ALL = '__all__';

// Widok "Todo": przeplatamy kategorie, żeby siatka nie była 50× Valorant z rzędu
const interleave = (items) => {
  const groups = {};
  items.forEach((item) => (groups[item.category] ??= []).push(item));
  const lists = Object.values(groups);
  const out = [];
  for (let i = 0; out.length < items.length; i++) {
    lists.forEach((list) => list[i] && out.push(list[i]));
  }
  return out;
};

const Portfolio = () => {
  const { t } = useLanguage();
  const [category, setCategory] = useState(ALL);
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [openIndex, setOpenIndex] = useState(null);
  const [activeId, setActiveId] = useState(null); // miniatura "pożyczona" przez podgląd – ukryta w siatce
  const gridRef = useRef(null);

  const categories = useMemo(() => {
    const counts = {};
    allProjects.forEach((p) => (counts[p.category] = (counts[p.category] || 0) + 1));
    return Object.entries(counts);
  }, []);

  const items = useMemo(
    () => (category === ALL ? interleave(allProjects) : allProjects.filter((p) => p.category === category)),
    [category]
  );

  const selectCategory = (cat) => {
    setCategory(cat);
    setVisible(PAGE_SIZE);
  };

  const getThumb = useCallback((id) => gridRef.current?.querySelector(`[data-thumb="${id}"]`), []);
  const closeLightbox = useCallback(() => {
    setOpenIndex(null);
    setActiveId(null);
  }, []);

  const filters = [[ALL, allProjects.length], ...categories];

  return (
    <Section id="trabajos" className="border-t border-ink-700">
      <div className="container-site">
        <SectionHeader eyebrow={t.portfolio.eyebrow} title={t.portfolio.title} desc={t.portfolio.desc} note={t.portfolio.note} />

        {/* FILTRY */}
        <div data-reveal className="-mx-5 md:mx-0 mb-8 overflow-x-auto px-5 md:px-0 [scrollbar-width:none]">
          <div className="flex gap-2 w-max md:w-auto md:flex-wrap" role="tablist">
            {filters.map(([cat, count]) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectCategory(cat)}
                  className={cn(
                    "h-10 rounded-full border px-4 text-[14px] whitespace-nowrap transition-colors duration-300",
                    active
                      ? "border-paper bg-paper text-ink"
                      : "border-ink-700 text-paper-dim hover:border-paper-mute hover:text-paper"
                  )}
                >
                  {cat === ALL ? t.portfolio.filterAll : cat}
                  <span className={cn("ml-2 font-mono text-[11px]", active ? "text-ink/60" : "text-paper-mute")}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* SIATKA */}
        <ul ref={gridRef} className="group/grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
          {items.slice(0, visible).map((item, i) => (
            <li
              key={`${category}-${item.id}`}
              className="transition-opacity duration-500 [@media(pointer:fine)]:group-hover/grid:opacity-45 [@media(pointer:fine)]:hover:!opacity-100"
            >
              {/* Kolejne miniatury wjeżdżają po kolei po zmianie filtra / "Mostrar más" */}
              <div className="animate-fade" style={{ animationDelay: `${(i % PAGE_SIZE) * 45}ms` }}>
                <button
                  data-thumb={item.id}
                  onClick={() => {
                    setActiveId(item.id);
                    setOpenIndex(i);
                  }}
                  aria-label={`${t.portfolio.open}: ${item.category}`}
                  className={cn(
                    "group relative block w-full overflow-hidden rounded-lg bg-ink-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal",
                    activeId === item.id && "invisible"
                  )}
                >
                  <img
                    src={item.img}
                    alt=""
                    loading="lazy"
                    className="aspect-video w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.2,0.9,0.1,1)] group-hover:scale-[1.06]"
                  />
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  <span className="pointer-events-none absolute inset-x-4 bottom-3.5 flex translate-y-3 items-center justify-between opacity-0 transition duration-500 ease-[cubic-bezier(0.2,0.9,0.1,1)] group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="text-[14px] font-semibold text-paper">{item.category}</span>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-paper text-ink">
                      <Maximize2 size={15} />
                    </span>
                  </span>
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col items-center gap-4">
          <p className="font-mono text-[12px] text-paper-mute">
            {t.portfolio.showing} {Math.min(visible, items.length)} {t.portfolio.of} {items.length}
          </p>
          {visible < items.length && (
            <button onClick={() => setVisible((v) => v + PAGE_SIZE)} className="btn-ghost">
              {t.portfolio.loadMore}
            </button>
          )}
        </div>
      </div>

      {openIndex !== null && (
        <Lightbox
          items={items}
          startIndex={openIndex}
          getThumb={getThumb}
          onIndexChange={setActiveId}
          onClose={closeLightbox}
          t={t}
        />
      )}
    </Section>
  );
};

export default Portfolio;
