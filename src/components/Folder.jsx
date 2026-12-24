import React, { useEffect, useRef, useState } from 'react';
import { cn } from './UI';
import { folderSheets } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { prefersReducedMotion } from '../lib/motion';
import { videoImage } from '../lib/images';
import { formatSubscribers, formatWhole } from '../lib/number';
import { pathFor } from '../lib/routes';
import { useYouTubeStats } from '../lib/youtube';

const BACK = 'M0 24 A24 24 0 0 1 24 0 H104 C122 0 124 26 142 26 H306 A24 24 0 0 1 330 50 V208 A24 24 0 0 1 306 232 H24 A24 24 0 0 1 0 208 Z';
// Teczka ma 33×23,2 em, a 1 em to 10 px razy --k, więc całą powiększa jedna zmienna (bez `scale`, z którym psuje się rozmycie szkła).
// Wachlarz miniatur: główna na środku, po bokach coraz bardziej przekręcone. Szerokość oraz [x, y, obrót, skala]
// w teczce zamkniętej i otwartej.
const SHEETS = [
  { width: 20.6, closed: [0, 3.5, 0, 1], open: [0, -3.6, 0, 1.06] },
  { width: 19.2, closed: [-5.8, 4.8, -6, 1], open: [-8.8, -1.4, -13, 1] },
  { width: 19.2, closed: [5.8, 4.8, 6, 1], open: [8.8, -1.4, 13, 1] },
  { width: 18.4, closed: [-7.8, 6, -10, 1], open: [-10.6, 2.4, -21, 0.95] },
  { width: 18.4, closed: [7.8, 6, 10, 1], open: [10.6, 2.4, 21, 0.95] },
];
const SPRING = 'duration-700 [transition-timing-function:cubic-bezier(0.22,1.12,0.36,1)]';

// Nazwy dla przejścia między stronami (@view-transition w index.html). Każda może być w dokumencie tylko raz,
// dlatego dostaje je dopiero kliknięta teczka: jej miniatury lecą na swoje miejsca na stronie twórcy.
const nameForTransition = (folder) => {
  document.querySelectorAll('[data-land], [data-fly]').forEach((el) => (el.style.viewTransitionName = 'none'));
  folder.querySelectorAll('[data-fly]').forEach((el) => (el.style.viewTransitionName = el.dataset.fly));
};

// Teczka twórcy z przodem z matowego szkła: miniatury w środku prześwitują przez nie rozmyte.
// Otwarta rozkłada je w wachlarz. Prowadzi do strony twórcy. `compact` – mała, z samym logo i podpisem pod spodem.
const Folder = ({ creator, index = 0, compact }) => {
  const { language, t } = useLanguage();
  const live = useYouTubeStats();
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [shown, setShown] = useState(false); // otwarta sama, bez najechania

  const { id, client, colors, glass, onGlass, made } = creator;
  const open = hovered || shown;

  // Na ekranie dotykowym nie ma najechania: teczka jest otwarta, gdy jest na środku ekranu.
  // Z myszą pierwsza otwiera się raz sama, gdy do niej dojedziemy – widać, że to działa. Małe same się nie otwierają.
  useEffect(() => {
    if (compact) return;
    const touch = !window.matchMedia('(hover: hover)').matches;
    const timers = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (touch) return setShown(entry.isIntersecting);
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (index > 0 || prefersReducedMotion()) return;
        timers.push(setTimeout(() => setShown(true), 200), setTimeout(() => setShown(false), 1700));
      },
      { rootMargin: touch ? '-38% 0px' : '-22% 0px' }
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [compact, index]);

  const onClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // otwieranie w nowej karcie
    nameForTransition(ref.current);
  };

  return (
    <a
      ref={ref}
      href={pathFor(language, { creator: id })}
      onClick={onClick}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => e.target.matches(':focus-visible') && setHovered(true)}
      onBlur={() => setHovered(false)}
      className={cn("block text-center outline-none", open && "relative z-[1]")}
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

        {folderSheets(creator).map((video, i) => {
          const [x, y, turn, scale] = SHEETS[i][open ? 'open' : 'closed'];
          return (
            <span
              key={i}
              data-fly={`sheet-${i}`}
              className={cn("absolute left-1/2 top-0 block aspect-video overflow-hidden rounded-[1.1em] border-[0.2em] border-white bg-white shadow-[0_1.2em_2.6em_-1em_rgb(20_8_2/0.5)] transition-transform", SPRING)}
              style={{ zIndex: SHEETS.length - i, width: `${SHEETS[i].width}em`, transform: `translate(-50%, 0) translate(${x}em, ${y}em) rotate(${turn}deg) scale(${scale})` }}
            >
              <img {...videoImage(video)} sizes="300px" alt="" loading="lazy" className="h-full w-full rounded-[0.8em] object-cover" />
            </span>
          );
        })}

        <span
          data-fly="folder-front"
          className={cn("absolute inset-x-0 bottom-0 top-[9.2em] z-10 origin-bottom rounded-[2.2em] border border-white/50 text-left shadow-[inset_0_0.12em_0_rgb(255_255_255/0.5),0_-0.8em_2.2em_-1em_rgb(20_8_2/0.4)] backdrop-blur-[1.4em] backdrop-saturate-150 transition-transform", SPRING)}
          style={{ transform: open ? 'rotateX(-30deg)' : 'none', background: `linear-gradient(180deg, ${glass[0]}, ${glass[1]})`, color: onGlass }}
        >
          <span className={cn("absolute flex items-center gap-[1.2em]", compact ? "inset-0 justify-center" : "inset-x-[2em] bottom-[1.8em]")}>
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
        </span>

        {made && !compact && (
          <span
            data-fly="folder-pill"
            className={cn("absolute -right-[1.2em] top-0 z-20 transition-transform", SPRING)}
            style={{ transform: open ? 'translate(0.4em, -7.7em) rotate(-3deg)' : 'rotate(5deg)' }}
          >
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
