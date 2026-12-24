import React, { useEffect, useRef, useState } from 'react';
import { cn } from './UI';
import { creatorVideos } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { useMediaQuery } from '../lib/media';
import { prefersReducedMotion } from '../lib/motion';
import { videoImage } from '../lib/images';
import { formatSubscribers, formatWhole } from '../lib/number';
import { pathFor } from '../lib/routes';
import { useYouTubeStats } from '../lib/youtube';

// Wszystkie wymiary dla teczki 330×232 px; w innym rozmiarze skaluje ją zmienna --k
const BACK = 'M0 24 A24 24 0 0 1 24 0 H104 C122 0 124 26 142 26 H306 A24 24 0 0 1 330 50 V208 A24 24 0 0 1 306 232 H24 A24 24 0 0 1 0 208 Z';
// Trzy miniatury jedna za drugą: szerokość i położenie w teczce zamkniętej, otwartej i otwartej na telefonie
const SHEETS = [
  { width: 286, closed: 42, open: -66, phone: -50 },
  { width: 266, closed: 33, open: -90, phone: -70 },
  { width: 246, closed: 25, open: -112, phone: -88 },
];
const SPRING = '[transition-timing-function:cubic-bezier(0.22,1.12,0.36,1)]';

// Nazwy dla przejścia między stronami (@view-transition w index.html). Każda może być w dokumencie tylko raz,
// dlatego dostaje je dopiero kliknięta teczka: jej miniatury lecą na swoje miejsca na stronie twórcy.
const nameForTransition = (folder) => {
  document.querySelectorAll('[data-land], [data-fly]').forEach((el) => (el.style.viewTransitionName = 'none'));
  folder.querySelectorAll('[data-fly]').forEach((el) => (el.style.viewTransitionName = el.dataset.fly));
};

// Teczka twórcy: zamknięta pokazuje brzeg miniatury, otwarta – całą. Prowadzi do strony twórcy.
const Folder = ({ creator, index = 0, compact }) => {
  const { language, t } = useLanguage();
  const live = useYouTubeStats();
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [shown, setShown] = useState(false); // otwarta sama, bez najechania
  const isPhone = !useMediaQuery('(min-width: 768px)', true);

  const { id, client, colors, made } = creator;
  const videos = creatorVideos(creator);
  const open = hovered || shown;

  // Na ekranie dotykowym nie ma najechania: teczka jest otwarta, gdy jest na środku ekranu.
  // Z myszą uchyla się raz, gdy do niej dojedziemy, żeby było widać, że coś w niej jest.
  useEffect(() => {
    const touch = !window.matchMedia('(hover: hover)').matches;
    const timers = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (touch) return setShown(entry.isIntersecting);
        if (!entry.isIntersecting) return;
        observer.disconnect();
        if (prefersReducedMotion()) return;
        timers.push(setTimeout(() => setShown(true), index * 140), setTimeout(() => setShown(false), 1300 + index * 140));
      },
      { rootMargin: touch ? '-38% 0px' : '-22% 0px' }
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [index]);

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
      className="flex flex-col items-center text-center outline-none"
    >
      <span className="block h-[calc(232px*var(--k))] w-[calc(330px*var(--k))]">
        <span className="relative block h-[232px] w-[330px] origin-top-left scale-[var(--k)] [perspective:1100px]">
          <span className="absolute inset-x-2 -bottom-7 h-16 bg-[radial-gradient(closest-side,rgb(40_18_4/0.3),transparent)]" />
          <svg data-fly="folder-back" viewBox="0 0 330 232" aria-hidden="true" className="absolute inset-0 h-full w-full">
            <defs>
              <linearGradient id={`folder-${id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={colors[1]} />
                <stop offset="1" stopColor={colors[2]} />
              </linearGradient>
            </defs>
            <path d={BACK} fill={`url(#folder-${id})`} />
          </svg>

          {[2, 1, 0].map((i) => {
            const sheet = SHEETS[i];
            const y = !open ? sheet.closed : isPhone ? sheet.phone : sheet.open;
            return (
              <span
                key={i}
                data-fly={`sheet-${i}`}
                className={cn("absolute left-1/2 top-0 block aspect-video overflow-hidden rounded-[13px] bg-ink-800 shadow-[0_5px_16px_-6px_rgb(20_8_2/0.5)] transition-transform duration-700", SPRING)}
                style={{ width: sheet.width, transform: `translate(-50%, ${y}px)`, transitionDelay: `${i * 40}ms` }}
              >
                <img {...videoImage(videos[i])} sizes="300px" alt="" loading="lazy" className="h-full w-full object-cover" />
                {/* Dwie tylne są przygaszone: widać jedną miniaturę, a nie stos */}
                {i > 0 && <span className={cn("absolute inset-0 bg-[#fff6ef] transition-opacity duration-500", open ? "opacity-[0.45]" : "opacity-80")} />}
              </span>
            );
          })}

          <span
            data-fly="folder-front"
            className={cn("absolute inset-x-0 bottom-0 top-[92px] grid origin-bottom place-items-center rounded-[24px] shadow-[inset_0_1px_1px_rgb(255_255_255/0.5),inset_0_5px_12px_rgb(255_255_255/0.16),0_-8px_20px_-8px_rgb(20_8_2/0.38)] transition-transform duration-700", SPRING)}
            style={{ transform: open ? 'rotateX(-26deg)' : 'none', background: `linear-gradient(180deg, ${colors[0]}, ${colors[1]})` }}
          >
            <img data-fly="creator-avatar" src={client.image} alt="" className="h-[88px] w-[88px] rounded-full object-cover" />
          </span>
        </span>
      </span>

      <span className={cn("block font-bold tracking-[-0.03em] transition-colors duration-300", compact ? "mt-3 text-[17px] md:mt-5 md:text-[20px]" : "mt-6 text-[22px]", hovered && "text-signal-ink")}>
        {client.short}
      </span>
      {!compact && (
        <span className="mt-0.5 block text-[15px] text-paper-dim">
          {formatSubscribers(live.subscribers(client), language)} {t.results.subscribers}
          {made && <span className="mt-0.5 block font-semibold text-signal-ink">{t.creators.made(formatWhole(made, language))}</span>}
        </span>
      )}
    </a>
  );
};

export default Folder;
