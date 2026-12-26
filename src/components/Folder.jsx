import React, { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from './UI';
import { folderSheets } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { prefersReducedMotion } from '../lib/motion';
import { videoImage, videoPreview } from '../lib/images';
import { formatSubscribers, formatWhole } from '../lib/number';
import { pathFor } from '../lib/routes';
import { useYouTubeStats } from '../lib/youtube';

// Teczka ma 33×23,2 em, a 1 em to 10 px razy --k, więc całą powiększa jedna zmienna (bez `scale`, z którym psuje się rozmycie szkła).
// Tył ma zakładkę po lewej, a przód stopień po prawej, więc jedno zachodzi na drugie jak w prawdziwej teczce.
const BACK = 'M0 24 A24 24 0 0 1 24 0 H104 C122 0 124 26 142 26 H306 A24 24 0 0 1 330 50 V208 A24 24 0 0 1 306 232 H24 A24 24 0 0 1 0 208 Z';

// Przód jako punkty: z nich jest i przycięcie (polygon w procentach skaluje się z teczką, a path() nie), i jego jasna krawędź
const FRONT = { width: 330, height: 140, round: 24, step: 15, from: 146, to: 188 };
const corner = (cx, cy, start) =>
  Array.from({ length: 8 }, (_, i) => {
    const angle = ((start + (i * 90) / 7) * Math.PI) / 180;
    return [cx + FRONT.round * Math.cos(angle), cy + FRONT.round * Math.sin(angle)];
  });
const frontPoints = [
  ...corner(FRONT.round, FRONT.step + FRONT.round, 180),
  ...Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return [FRONT.from + (FRONT.to - FRONT.from) * t, FRONT.step * (1 - t * t * (3 - 2 * t))];
  }),
  ...corner(FRONT.width - FRONT.round, FRONT.round, 270),
  ...corner(FRONT.width - FRONT.round, FRONT.height - FRONT.round, 0),
  ...corner(FRONT.round, FRONT.height - FRONT.round, 90),
];
const FRONT_CLIP = `polygon(${frontPoints.map(([x, y]) => `${((x / FRONT.width) * 100).toFixed(2)}% ${((y / FRONT.height) * 100).toFixed(2)}%`).join(',')})`;
const FRONT_EDGE = `M${frontPoints.map((point) => point.map((v) => v.toFixed(1)).join(' ')).join('L')}Z`;

// Pięć miniatur 28×15,75 em. Zamknięte stoją jedna za drugą, każda głębsza trochę mniejsza i wyższa.
// Zamknięte: [y, skala]. Otwarte rozkładają się w wachlarz: [x, y, obrót, skala]. Skala i obrót liczą się
// od środka dolnej krawędzi (style: .folder-sheet w index.css).
const SHEETS = [
  { closed: [4.7, 1], open: [0, -7.4, 0, 0.78] },
  { closed: [2.85, 0.945], open: [-7.6, -6.5, -13, 0.69] },
  { closed: [1.15, 0.89], open: [7.6, -6.5, 13, 0.69] },
  { closed: [1.2, 0.85], open: [-8.9, -3.6, -21, 0.625] },
  { closed: [1.2, 0.85], open: [8.9, -3.6, 21, 0.625] },
];
const sheetStyle = ({ closed, open }, i) => ({
  '--i': i,
  '--cy': `${closed[0]}em`,
  '--cs': closed[1],
  '--ox': `${open[0]}em`,
  '--oy': `${open[1]}em`,
  '--or': `${open[2]}deg`,
  '--os': open[3],
  zIndex: SHEETS.length - i,
});

// Nazwy dla przejścia między stronami (@view-transition w index.html). Każda może być w dokumencie tylko raz,
// dlatego dostaje je dopiero kliknięta teczka: jej miniatury lecą na swoje miejsca na stronie twórcy.
// Przy powrocie nadaje je skrypt w index.html.
const nameForTransition = (folder) => {
  document.querySelectorAll('[data-land], [data-fly]').forEach((el) => (el.style.viewTransitionName = 'none'));
  folder.querySelectorAll('[data-fly]').forEach((el) => (el.style.viewTransitionName = el.dataset.fly));
};

// Teczka twórcy z przodem z matowego szkła. Rozmyta miniatura, która przez nie prześwituje, jest jego częścią (.folder-ghost),
// a nie prawdziwym backdrop-filter: ten nie trzyma się kształtu przodu, znika w przejściu między stronami i liczy się w każdej klatce.
// Otwarta rozkłada je w wachlarz. Prowadzi do strony twórcy. `compact` – mała, z samym logo i podpisem pod spodem.
// `lifted` – numer miniatury, która ma się wysunąć (najechany film z listy obok).
const Folder = ({ creator, compact, lifted = null }) => {
  const { language, t } = useLanguage();
  const live = useYouTubeStats();
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [centered, setCentered] = useState(false);

  const { id, client, colors, glass, onGlass, made } = creator;
  const open = hovered || centered || lifted !== null;
  const sheets = folderSheets(creator);

  // Pierwszy wjazd na ekran: miniatury wpadają do pustej teczki jedna po drugiej, a na koniec zamyka się przód
  useEffect(() => {
    const el = ref.current;
    if (compact || prefersReducedMotion() || el.getBoundingClientRect().top < window.innerHeight) return;
    let timer;
    el.dataset.stage = 'waiting';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        el.dataset.stage = 'landing';
        timer = setTimeout(() => delete el.dataset.stage, 1700);
      },
      { rootMargin: '-10% 0px -24%' }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      delete el.dataset.stage;
    };
  }, [compact]);

  // Na ekranie dotykowym nie ma najechania: teczka jest otwarta, gdy jest na środku ekranu
  useEffect(() => {
    if (compact || window.matchMedia('(hover: hover)').matches) return;
    const observer = new IntersectionObserver(([entry]) => setCentered(entry.isIntersecting), { rootMargin: '-38% 0px' });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [compact]);

  // Strona wraca z pamięci przeglądarki taka, jaka była przy wyjściu, więc teczka musi się zamknąć już teraz
  useEffect(() => {
    const onHide = () => flushSync(() => setHovered(false));
    window.addEventListener('pagehide', onHide);
    return () => window.removeEventListener('pagehide', onHide);
  }, []);

  const onClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // otwieranie w nowej karcie
    nameForTransition(ref.current);
  };

  return (
    <a
      ref={ref}
      href={pathFor(language, { creator: id })}
      data-folder={id}
      data-open={open || undefined}
      onClick={onClick}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setHovered(true)}
      onBlur={() => setHovered(false)}
      className={cn("folder block text-center outline-none", open && "relative z-[1]")}
    >
      <span className="relative block h-[23.2em] w-[33em] text-[calc(10px*var(--k))] leading-none [perspective:110em]">
        <span className="absolute inset-x-[1.6em] -bottom-[2.2em] h-[6em] rounded-full opacity-40 blur-[2.2em]" style={{ background: colors[2] }} />
        <svg data-fly="folder-back" viewBox="0 0 330 232" aria-hidden="true" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id={`folder-${id}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={colors[0]} />
              <stop offset="0.25" stopColor={colors[1]} />
              <stop offset="1" stopColor={colors[2]} />
            </linearGradient>
          </defs>
          <path d={BACK} fill={`url(#folder-${id})`} />
        </svg>

        {sheets.map((video, i) => (
          <span
            key={i}
            data-fly={`sheet-${i}`}
            data-up={lifted === i || undefined}
            className="folder-sheet absolute left-1/2 top-0 block aspect-video w-[28em] overflow-hidden rounded-[1.3em] bg-ink-800 shadow-[0_0_0_0.16em_rgb(255_255_255/0.92),0_1.2em_2.6em_-1em_rgb(20_8_2/0.5)]"
            style={sheetStyle(SHEETS[i], i)}
          >
            <img {...videoImage(video)} sizes="360px" alt="" loading="lazy" className="h-full w-full object-cover" />
          </span>
        ))}

        <span data-fly="folder-front" className="folder-front absolute inset-x-0 bottom-0 z-10 block h-[14em] text-left" style={{ color: onGlass }}>
          {/* Cień na miniaturach. Osobno, bo szkło jest przycięte, a cień wypada poza nie */}
          <span className="absolute inset-x-[0.4em] bottom-0 top-[1.2em] rounded-[2.4em] shadow-[0_-0.7em_2em_-0.7em_rgb(20_8_2/0.5)]" />
          <span className="absolute inset-0" style={{ clipPath: FRONT_CLIP, background: `linear-gradient(180deg, ${colors[1]}, ${colors[2]})` }}>
            <span className="folder-ghost absolute" style={{ backgroundImage: `url(${videoPreview(sheets[0])})` }} />
            <span className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${glass[0]}, ${glass[1]})` }} />
          </span>
          <svg viewBox={`0 0 ${FRONT.width} ${FRONT.height}`} aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
            <defs>
              <linearGradient id={`edge-${id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
                <stop offset="0.35" stopColor="#fff" stopOpacity="0.3" />
                <stop offset="1" stopColor="#fff" stopOpacity="0.12" />
              </linearGradient>
            </defs>
            <path d={FRONT_EDGE} fill="none" stroke={`url(#edge-${id})`} strokeWidth="1.3" />
          </svg>
          <span className={cn("absolute flex items-center gap-[1.2em]", compact ? "inset-0 justify-center pt-[1em]" : "bottom-[1.9em] left-[2em] right-[7em]")}>
            <img
              data-fly="creator-avatar"
              src={client.image}
              alt=""
              className={cn("shrink-0 rounded-full object-cover shadow-[0_0_0_0.2em_rgb(255_255_255/0.95)]", compact ? "h-[7.4em] w-[7.4em]" : "h-[4.6em] w-[4.6em] lg:h-[4em] lg:w-[4em]")}
            />
            {!compact && (
              <span className="min-w-0">
                <span className="block text-[2.1em] font-bold leading-[1.2] tracking-[-0.03em] lg:text-[1.9em]">{client.short}</span>
                <span className="block whitespace-nowrap text-[1.5em] font-medium leading-[1.3] opacity-90 lg:text-[1.25em]">
                  {formatSubscribers(live.subscribers(client), language)} {t.results.subscribers}
                </span>
              </span>
            )}
          </span>
          {!compact && (
            <span
              aria-hidden="true"
              className="absolute bottom-[1.9em] right-[1.9em] grid h-[4.2em] w-[4.2em] place-items-center rounded-[1.35em] shadow-[0_0.6em_1.4em_-0.6em_rgb(20_8_2/0.6)]"
              style={{ background: onGlass, color: onGlass === '#ffffff' ? colors[2] : '#ffffff' }}
            >
              <ArrowRight strokeWidth={2.4} className="folder-arrow h-[1.9em] w-[1.9em]" />
            </span>
          )}
        </span>

        {made && !compact && (
          <span data-fly="folder-pill" className="folder-pill absolute -right-[1.2em] top-0 z-20 block">
            <span className="flex items-center gap-[0.6em] whitespace-nowrap rounded-full bg-ink-900 px-[1.05em] py-[0.72em] text-[1.5em] font-bold tracking-[-0.01em] text-paper shadow-[0_0.9em_1.9em_-0.8em_rgb(60_26_6/0.5)] lg:text-[1.3em]">
              <span className="h-[0.6em] w-[0.6em] rounded-full bg-signal shadow-[0_0_0_0.3em_rgb(var(--signal)/0.2)]" />
              {t.creators.made(formatWhole(made, language))}
            </span>
          </span>
        )}
      </span>

      {compact && (
        <span className={cn("mt-3 block text-[17px] font-bold tracking-[-0.03em] transition-colors duration-300 md:mt-5 md:text-[20px]", hovered && "text-signal-ink")}>
          {client.short}
        </span>
      )}
    </a>
  );
};

export default Folder;
