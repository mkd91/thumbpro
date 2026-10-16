import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cn } from './UI';
import { lockScroll, prefersReducedMotion } from '../lib/motion';

const EASE = 'cubic-bezier(0.2, 0.9, 0.1, 1)';
const CLOSE_MS = 480;

// Rozmiar dużego podglądu 16:9 dopasowany do okna
const frameSize = () => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const width = Math.min(vw - (vw >= 768 ? 176 : 32), 1152, ((vh - 150) * 16) / 9);
  return { width: Math.round(width), height: Math.round((width * 9) / 16) };
};

// Transformacja, która nakłada prostokąt `to` na prostokąt `from` (technika FLIP)
const invert = (from, to) =>
  `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})`;

const pad = (n) => String(n).padStart(2, '0');

const Lightbox = ({ items, startIndex, getThumb, onIndexChange, onClose, t }) => {
  const [index, setIndex] = useState(startIndex);
  const [previous, setPrevious] = useState(null); // { item, dir } – obrazek, który właśnie odjeżdża
  const [shown, setShown] = useState(false);       // tło i przyciski
  const [size, setSize] = useState(frameSize);
  const frameRef = useRef(null);
  const closingRef = useRef(false);
  const touchRef = useRef(null);
  const reduced = prefersReducedMotion();
  const item = items[index];

  // Wejście: podgląd wylatuje z klikniętej miniatury
  useLayoutEffect(() => {
    const el = frameRef.current;
    const thumb = getThumb(items[startIndex].id);
    if (thumb && !reduced) {
      el.style.transition = 'none';
      el.style.transform = invert(thumb.getBoundingClientRect(), el.getBoundingClientRect());
      el.getBoundingClientRect(); // wymuszenie przeliczenia przed startem animacji
      el.style.transition = `transform 0.6s ${EASE}`;
      el.style.transform = 'none';
    }
    const id = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Wyjście: podgląd wraca na miejsce miniatury (albo znika, jeśli jej nie widać)
  const close = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setShown(false);
    const el = frameRef.current;
    const rect = getThumb(items[index].id)?.getBoundingClientRect();
    const onScreen = rect && rect.bottom > 0 && rect.top < window.innerHeight;
    if (onScreen && !reduced) {
      el.style.transition = `transform 0.5s ${EASE}`;
      el.style.transform = invert(rect, el.getBoundingClientRect());
    } else {
      el.style.transition = 'transform 0.35s ease, opacity 0.35s ease';
      el.style.transform = 'scale(0.94)';
      el.style.opacity = '0';
    }
    setTimeout(onClose, reduced ? 0 : CLOSE_MS);
  }, [index, items, getThumb, onClose, reduced]);

  const move = useCallback(
    (dir) => {
      if (closingRef.current) return;
      setPrevious({ item: items[index], dir });
      setIndex((index + dir + items.length) % items.length);
    },
    [index, items]
  );

  useEffect(() => {
    onIndexChange(items[index].id);
  }, [index, items, onIndexChange]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') move(1);
      if (e.key === 'ArrowLeft') move(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [close, move]);

  useEffect(() => {
    lockScroll(true);
    const onResize = () => setSize(frameSize());
    window.addEventListener('resize', onResize);
    return () => {
      lockScroll(false);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Przesunięcie palcem na telefonie
  const onTouchStart = (e) => (touchRef.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchRef.current;
    touchRef.current = null;
    if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
  };

  const stop = (e) => e.stopPropagation();
  const fade = cn('transition-opacity duration-300', shown ? 'opacity-100' : 'opacity-0');
  const dir = previous?.dir ?? 0;

  return (
    <div role="dialog" aria-modal="true" aria-label={item.category} className="fixed inset-0 z-[60]" onClick={close}>
      <div className={cn('absolute inset-0 bg-ink/95 backdrop-blur-md transition-opacity duration-500', shown ? 'opacity-100' : 'opacity-0')} />

      <div className="relative flex h-full flex-col">
        <div className={cn('container-site flex h-16 shrink-0 items-center justify-between font-mono text-[12px] text-paper-dim', fade)}>
          <span>
            {item.category} · {pad(index + 1)} / {items.length}
          </span>
          <button onClick={close} aria-label={t.portfolio.close} className="-mr-2 p-2 text-paper hover:text-signal transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-1 items-center justify-center pb-16">
          <div
            ref={frameRef}
            onClick={stop}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            style={{ ...size, transformOrigin: '0 0' }}
            className="relative overflow-hidden rounded-lg bg-ink-900 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]"
          >
            {previous && (
              <img
                key={`prev-${previous.item.id}-${index}`}
                src={previous.item.img}
                alt=""
                className={cn('absolute inset-0 h-full w-full object-cover', dir > 0 ? 'animate-swap-out-next' : 'animate-swap-out-prev')}
              />
            )}
            <img
              key={item.id}
              src={item.img}
              alt={item.category}
              className={cn(
                'absolute inset-0 h-full w-full object-cover',
                dir > 0 && 'animate-swap-in-next',
                dir < 0 && 'animate-swap-in-prev'
              )}
            />
          </div>
        </div>

        {[-1, 1].map((d) => (
          <button
            key={d}
            onClick={(e) => {
              stop(e);
              move(d);
            }}
            aria-label={d < 0 ? t.portfolio.prev : t.portfolio.next}
            className={cn(
              'absolute top-1/2 -translate-y-1/2 grid h-12 w-12 place-items-center rounded-full border border-ink-700 bg-ink/80 text-paper backdrop-blur hover:border-paper hover:bg-paper hover:text-ink',
              d < 0 ? 'left-2 md:left-6' : 'right-2 md:right-6',
              'transition-[opacity,background-color,color,border-color] duration-300',
              shown ? 'opacity-100' : 'opacity-0'
            )}
          >
            {d < 0 ? <ChevronLeft size={22} /> : <ChevronRight size={22} />}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Lightbox;
