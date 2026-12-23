import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cn } from './UI';
import { gridImage, large, small } from '../lib/images';
import { isFinePointer, lockScroll, prefersReducedMotion } from '../lib/motion';

const EASE = 'cubic-bezier(0.2, 0.9, 0.1, 1)';

// Easing "sprężyny" (lekko tłumiona) zapisany jako CSS linear() – do powrotu obrazka po
// niedokończonym przeciągnięciu palcem. Starsze przeglądarki dostają zwykłe wyhamowanie.
const OPEN_MS = 700;
const CLOSE_MS = 620;
const ARC_EASE = 'cubic-bezier(0.45, 0, 0.2, 1)'; // krzywa łuku karty (otwieranie i odkładanie)
const SPRING = (() => {
  const zeta = 0.68;
  const omega = 7;
  const wd = omega * Math.sqrt(1 - zeta * zeta);
  const points = Array.from({ length: 49 }, (_, i) => {
    const t = (i / 48) * 1.2;
    const x = 1 - Math.exp(-zeta * omega * t) * (Math.cos(wd * t) + ((zeta * omega) / wd) * Math.sin(wd * t));
    return i === 48 ? '1' : x.toFixed(4);
  });
  const value = `linear(${points.join(', ')})`;
  return typeof CSS !== 'undefined' && CSS.supports('animation-timing-function', value) ? value : EASE;
})();

// Rozmiar dużego podglądu 16:9 dopasowany do okna (z miejscem na pasek miniatur)
const frameSize = () => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const strip = vw >= 768 ? 112 : 88;
  const width = Math.min(vw - (vw >= 768 ? 176 : 32), 1152, ((vh - 64 - strip - 24) * 16) / 9);
  return { width: Math.round(width), height: Math.round((width * 9) / 16) };
};

// Przesunięcie i skala, które nakładają duży podgląd (`to`) na miniaturę (`from`), liczone od środka
const flip = (from, to) => ({
  dx: from.left + from.width / 2 - (to.left + to.width / 2),
  dy: from.top + from.height / 2 - (to.top + to.height / 2),
  s: from.width / to.width,
});

// Jedna postać transformacji we wszystkich klatkach – dzięki temu przechył 3D płynnie się interpoluje
const tf = ({ dx = 0, dy = 0, rx = 0, rz = 0, s = 1 } = {}) =>
  `perspective(1400px) translate(${dx}px, ${dy}px) rotateX(${rx}deg) rotateZ(${rz}deg) scale(${s})`;

const pad = (n) => String(n).padStart(2, '0');

// Duży obrazek w AVIF (starsze przeglądarki dostają WebP 960 px). Zanim się wczyta,
// w tle widać tę samą miniaturę z siatki.
const Picture = ({ item, alt, className }) => (
  <picture className="contents">
    <source type="image/avif" srcSet={large(item)} />
    <img
      src={`${item.src}-960.webp`}
      alt={alt}
      className={className}
      style={{ background: `url("${gridImage(item).src}") center / cover` }}
    />
  </picture>
);

const Lightbox = ({ items, startIndex, getThumb, altFor, labelFor, onIndexChange, onClose, t }) => {
  const [index, setIndex] = useState(startIndex);
  const [previous, setPrevious] = useState(null); // { item, dir } – obrazek, który właśnie odjeżdża
  const [shown, setShown] = useState(false);       // tło i przyciski
  const [landed, setLanded] = useState(false);     // obrazek "wylądował" – włącza poświatę i przechył
  const [size, setSize] = useState(frameSize);
  const frameRef = useRef(null);
  const tiltRef = useRef(null);
  const glareRef = useRef(null);
  const backdropRef = useRef(null);
  const stripRef = useRef(null);
  const closingRef = useRef(false);
  const touchRef = useRef(null);
  const firstScrollRef = useRef(true);
  const reduced = prefersReducedMotion();
  const item = items[index];
  const dir = previous?.dir ?? 0;

  // Wejście = lustrzane odbicie odkładania: karta podnosi się z miejsca miniatury
  // i spokojnym łukiem z lekkim przechyłem 3D osiada na środku
  useLayoutEffect(() => {
    const el = frameRef.current;
    // Blokada przewijania PRZED pomiarem – zniknięcie paska przewijania nie przesunie już obrazka w trakcie lotu
    lockScroll(true);
    let anim;
    const thumb = getThumb(items[startIndex].id);
    if (thumb && !reduced) {
      const { dx, dy, s } = flip(thumb.getBoundingClientRect(), el.getBoundingClientRect());
      anim = el.animate(
        [
          { transform: tf({ dx, dy, s }) },
          { offset: 0.55, transform: tf({ dx: dx * 0.45, dy: dy * 0.45 - 40, s: (1 + s) / 2, rx: 12, rz: -1.5 }) },
          { transform: tf() },
        ],
        { duration: OPEN_MS, easing: ARC_EASE }
      );
      anim.finished.then(() => setLanded(true)).catch(() => {});
    } else {
      setLanded(true);
    }
    const id = requestAnimationFrame(() => setShown(true));
    return () => {
      // Sprzątanie (w trybie deweloperskim React uruchamia ten efekt dwa razy – bez tego
      // drugi pomiar trafiał w obrazek już w trakcie animacji i lot "znikał")
      cancelAnimationFrame(id);
      anim?.cancel();
      lockScroll(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Wyjście: podgląd wraca na miejsce miniatury (albo znika, jeśli jej nie widać)
  const close = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setShown(false);
    setLanded(false);

    const el = frameRef.current;
    const current = el.style.transform || 'none'; // np. w trakcie przeciągania palcem
    el.getAnimations().forEach((a) => a.cancel());
    el.style.transform = 'none';
    tiltRef.current.style.transform = '';
    if (backdropRef.current) backdropRef.current.style.opacity = '';

    if (reduced) return onClose();

    const to = el.getBoundingClientRect();
    const rect = getThumb(items[index].id)?.getBoundingClientRect();
    const onScreen = rect && rect.bottom > 0 && rect.top < window.innerHeight;
    const start = current === 'none' ? tf() : current;
    let anim;
    if (onScreen) {
      // Powrót tym samym łukiem na miejsce miniatury
      const { dx, dy, s } = flip(rect, to);
      anim = el.animate(
        [
          { transform: start },
          { offset: 0.45, transform: tf({ dx: dx * 0.45, dy: dy * 0.45 - 40, s: (1 + s) / 2, rx: 12, rz: 1.5 }) },
          { transform: tf({ dx, dy, s }) },
        ],
        { duration: CLOSE_MS, easing: ARC_EASE, fill: 'forwards' }
      );
    } else {
      anim = el.animate(
        [
          { transform: start, opacity: 1 },
          { transform: tf({ dy: 40, s: 0.92, rx: 10 }), opacity: 0 },
        ],
        { duration: 360, easing: 'ease', fill: 'forwards' }
      );
    }
    anim.finished.then(onClose, onClose);
  }, [index, items, getThumb, onClose, reduced]);

  const goTo = useCallback(
    (next) => {
      if (closingRef.current || next === index) return;
      setPrevious({ item: items[index], dir: next > index ? 1 : -1 });
      setIndex(next);
    },
    [index, items]
  );
  const move = useCallback((d) => goTo((index + d + items.length) % items.length), [goTo, index, items.length]);

  useEffect(() => {
    onIndexChange(items[index].id);
  }, [index, items, onIndexChange]);

  // Sąsiednie obrazki wczytujemy z wyprzedzeniem, żeby przełączały się od razu
  useEffect(() => {
    [1, -1].forEach((d) => {
      new Image().src = large(items[(index + d + items.length) % items.length]);
    });
  }, [index, items]);

  // Pasek miniatur: aktywna zawsze na środku
  useEffect(() => {
    const strip = stripRef.current;
    const thumb = strip?.querySelector(`[data-strip="${index}"]`);
    if (!thumb) return;
    strip.scrollTo({
      left: thumb.offsetLeft - strip.clientWidth / 2 + thumb.offsetWidth / 2,
      behavior: firstScrollRef.current || reduced ? 'auto' : 'smooth',
    });
    firstScrollRef.current = false;
  }, [index, reduced]);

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
    const onResize = () => setSize(frameSize());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Przechył 3D z odbiciem światła za kursorem (tylko mysz)
  const onPointerMove = (e) => {
    if (!landed || reduced || !isFinePointer()) return;
    const r = tiltRef.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    tiltRef.current.style.transform = `perspective(1400px) rotateX(${-py * 7}deg) rotateY(${px * 9}deg) scale(1.015)`;
    glareRef.current.style.opacity = '1';
    glareRef.current.style.background = `radial-gradient(600px circle at ${(px + 0.5) * 100}% ${(py + 0.5) * 100}%, rgba(255,255,255,0.22), transparent 55%)`;
  };
  const onPointerLeave = () => {
    tiltRef.current.style.transform = '';
    glareRef.current.style.opacity = '0';
  };

  // Telefon: przesunięcie w bok = następny/poprzedni, przeciągnięcie w dół = zamknięcie
  const onTouchStart = (e) => {
    const { clientX, clientY } = e.touches[0];
    touchRef.current = { x: clientX, y: clientY, dy: 0, vertical: null };
  };
  const onTouchMove = (e) => {
    const touch = touchRef.current;
    if (!touch || closingRef.current) return;
    const dx = e.touches[0].clientX - touch.x;
    const dy = e.touches[0].clientY - touch.y;
    if (touch.vertical === null && Math.abs(dx) + Math.abs(dy) > 10) touch.vertical = Math.abs(dy) > Math.abs(dx);
    if (!touch.vertical) return;
    touch.dy = Math.max(0, dy);
    frameRef.current.style.transform = `translate(0, ${touch.dy}px) scale(${1 - Math.min(touch.dy, 400) / 1600})`;
    backdropRef.current.style.opacity = `${1 - Math.min(touch.dy / 400, 0.6)}`;
  };
  const onTouchEnd = (e) => {
    const touch = touchRef.current;
    touchRef.current = null;
    if (!touch) return;
    if (touch.vertical) {
      if (touch.dy > 110) return close();
      // za mało – obrazek wraca na miejsce
      const el = frameRef.current;
      const from = el.style.transform;
      el.style.transform = '';
      backdropRef.current.style.opacity = '';
      if (from) el.animate([{ transform: from }, { transform: 'none' }], { duration: 500, easing: SPRING });
      return;
    }
    const dx = e.changedTouches[0].clientX - touch.x;
    if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
  };

  const stop = (e) => e.stopPropagation();
  const fade = cn('transition-opacity duration-500', shown ? 'opacity-100 delay-150' : 'opacity-0');

  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={labelFor(item)} className="fixed inset-0 z-[60]" onClick={close}>
      <div
        ref={backdropRef}
        className={cn('absolute inset-0 bg-ink/90 backdrop-blur-xl transition-opacity duration-500', shown ? 'opacity-100' : 'opacity-0')}
      />

      <div className="relative flex h-full flex-col">
        <div className={cn('container-site flex h-16 shrink-0 items-center justify-between text-sm text-paper-dim', fade)}>
          <span className="flex gap-4">
            <span className="text-paper">{labelFor(item)}</span>
            <span className="tabular-nums">{pad(index + 1)} / {items.length}</span>
          </span>
          <button onClick={close} aria-label={t.portfolio.close} className="-mr-2 p-2 text-paper hover:text-signal transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center">
          {/* Tryb ambientowy: kolory obrazka rozlewają się w tle, jak na YouTube */}
          <div
            aria-hidden="true"
            style={size}
            className={cn(
              'pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-1000',
              landed && shown ? 'opacity-50 dark:opacity-70' : 'opacity-0'
            )}
          >
            {previous && (
              <img
                key={`amb-prev-${previous.item.id}-${index}`}
                src={small(previous.item)}
                alt=""
                className="absolute inset-0 h-full w-full scale-110 object-cover blur-[70px] saturate-150 animate-ambient-out"
              />
            )}
            <img
              key={`amb-${item.id}`}
              src={small(item)}
              alt=""
              className={cn('absolute inset-0 h-full w-full scale-110 object-cover blur-[70px] saturate-150', previous && 'animate-ambient-in')}
            />
          </div>

          <div
            ref={frameRef}
            onClick={stop}
            onPointerMove={onPointerMove}
            onPointerLeave={onPointerLeave}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
            style={{ ...size, transformOrigin: 'center' }}
            className="relative touch-pan-x"
          >
            <div
              ref={tiltRef}
              className="relative h-full w-full overflow-hidden rounded-lg bg-ink-900 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)] transition-transform duration-500 ease-out will-change-transform"
            >
              {previous && (
                <Picture
                  key={`prev-${previous.item.id}-${index}`}
                  item={previous.item}
                  alt=""
                  className={cn('absolute inset-0 h-full w-full object-cover', dir > 0 ? 'animate-swap-out-next' : 'animate-swap-out-prev')}
                />
              )}
              <Picture
                key={item.id}
                item={item}
                alt={altFor(item)}
                className={cn(
                  'absolute inset-0 h-full w-full object-cover',
                  dir > 0 && 'animate-swap-in-next',
                  dir < 0 && 'animate-swap-in-prev'
                )}
              />
              {/* odbicie światła przy przechyle */}
              <div ref={glareRef} className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-300" />
            </div>
          </div>
        </div>

        {/* PASEK MINIATUR */}
        <div
          ref={stripRef}
          onClick={stop}
          className={cn('relative h-[88px] md:h-28 shrink-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden', fade)}
        >
          <div className="flex h-full w-max items-center gap-2 px-[50vw]">
            {items.map((it, i) => (
              <button
                key={it.id}
                data-strip={i}
                onClick={() => goTo(i)}
                aria-label={`${labelFor(it)} ${i + 1}`}
                className={cn(
                  'h-11 md:h-14 aspect-video shrink-0 overflow-hidden rounded-[5px] transition duration-300',
                  i === index
                    ? 'opacity-100 ring-2 ring-signal ring-offset-2 ring-offset-ink scale-110'
                    : 'opacity-35 hover:opacity-80'
                )}
              >
                <img src={small(it)} alt="" loading="lazy" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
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
            'transition-[opacity,background-color,color,border-color] duration-500',
            shown ? 'opacity-100' : 'opacity-0'
          )}
        >
          {d < 0 ? <ChevronLeft size={22} /> : <ChevronRight size={22} />}
        </button>
      ))}
    </div>,
    document.body
  );
};

export default Lightbox;
