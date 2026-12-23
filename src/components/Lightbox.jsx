import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, X } from 'lucide-react';
import Backdrop from './Backdrop';
import { cn } from './UI';
import { gridImage, large, small } from '../lib/images';
import { clamp, jumpTo, lockScroll, prefersReducedMotion, rippleFrom } from '../lib/motion';

// Podgląd portfolio: strona rozpływa się w tle, a kliknięta miniatura i jej sąsiadki wylatują
// ze swoich miejsc w siatce i układają się w zakrzywiony rząd (jak ekran w Hero).
// Na telefonie trzymanym pionowo rząd biegnie z góry na dół, bo tam jest miejsce.
// Zamknięcie odkłada miniatury z powrotem do siatki.

// --- ŁUK ---
const STEP = 20;     // stopnie między miniaturami
const DEPTH = 2.6;   // perspektywa w szerokościach miniatury
const LIFT = 34;     // px: rząd leży trochę powyżej środka ekranu, bo na dole są przyciski

// --- RUCH ---
const OPEN_MS = 850;
const CLOSE_MS = 560;
const CLOSE_EASE = 'cubic-bezier(0.35, 0, 0.1, 1)';
const STIFFNESS = 190; // sprężyna, która dociąga rząd do najbliższej miniatury
const DAMPING = 24;

// Sprężyna zapisana jako CSS linear() – do lotu z siatki. Starsze przeglądarki dostają zwykłe wyhamowanie.
const SPRING = (() => {
  const zeta = 0.78;
  const omega = 9;
  const wd = omega * Math.sqrt(1 - zeta * zeta);
  const points = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40;
    const x = 1 - Math.exp(-zeta * omega * t) * (Math.cos(wd * t) + ((zeta * omega) / wd) * Math.sin(wd * t));
    return i === 40 ? '1' : x.toFixed(4);
  });
  const value = `linear(${points.join(', ')})`;
  return typeof CSS !== 'undefined' && CSS.supports('animation-timing-function', value) ? value : 'cubic-bezier(0.2, 0.9, 0.1, 1)';
})();

const mod = (a, n) => ((a % n) + n) % n;

// Środkowa miniatura 16:9 dopasowana do okna; obok niej zostaje miejsce na sąsiednie
const measure = () => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const vertical = vh > vw * 1.15;
  const width = Math.round(vertical ? Math.min(vw * 0.88, 720) : Math.min(vw * 0.7, 1240, ((vh - (vh < 500 ? 124 : 190)) * 16) / 9));
  const height = Math.round((width * 9) / 16);
  // step – odległość między środkami sąsiednich miniatur, sides – ile ich jest z każdej strony
  return { width, height, vertical, step: vertical ? height * 1.1 : width * 1.05, sides: vertical ? 3 : 2 };
};

// Zawsze ta sama lista funkcji – dzięki temu przeglądarka płynnie przechodzi z siatki na łuk
const tf = (geo, { x = 0, y = 0, z = 0, rx = 0, ry = 0, s = 1 }) =>
  `perspective(${(DEPTH * geo.width).toFixed(1)}px) translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, ${z.toFixed(2)}px) rotateX(${rx.toFixed(3)}deg) rotateY(${ry.toFixed(3)}deg) scale(${s.toFixed(4)})`;

// Miejsce na łuku `d` miniatur od środka (`pull` – o tyle palec ściągnął rząd w dół)
const onArc = (geo, d, pull = 0) => {
  const a = d * STEP;
  const rad = (a * Math.PI) / 180;
  const radius = geo.step / (2 * Math.tan((STEP * Math.PI) / 360));
  const along = radius * Math.sin(rad);
  const z = radius * (1 - Math.cos(rad));
  return geo.vertical ? tf(geo, { y: along, z, rx: a }) : tf(geo, { x: along, y: pull, z, ry: -a, s: 1 - clamp(pull / 1600, 0, 0.25) });
};
// Sąsiednie są przygaszone (blednie obrazek w nieprzezroczystej ramce, więc siatka tła nie prześwituje)
const fadeAt = (d) => 1 - 0.45 * clamp(Math.abs(d)) - 0.2 * clamp(Math.abs(d) - 1);

// Miejsce miniatury w siatce, jeśli jest na ekranie (albo tuż za jego krawędzią)
const rectOf = (thumb) => {
  const r = thumb?.getBoundingClientRect();
  return r && r.bottom > -80 && r.top < window.innerHeight + 80 ? r : null;
};

const stageCentre = (stage) => {
  const r = stage.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 - LIFT };
};

// Miniatura dokładnie nałożona na swoje miejsce w siatce
const inGrid = (geo, rect, centre) =>
  tf(geo, { x: rect.left + rect.width / 2 - centre.x, y: rect.top + rect.height / 2 - centre.y, s: rect.width / geo.width });
// Rogi z siatki przeliczone na skalę, w której miniatura startuje
const cornerAt = (geo, rect, thumb) => `${(parseFloat(getComputedStyle(thumb).borderTopLeftRadius) * geo.width) / rect.width}px`;

const part = (el, name) => el.querySelector(`[data-${name}]`);

const Slide = ({ v, item, alt, size, current, near, hd, shown, slides }) => {
  const [ready, setReady] = useState(false);

  return (
    <div
      ref={(el) => {
        slides.current.set(v, el);
        return () => slides.current.delete(v);
      }}
      data-slide={v}
      aria-hidden={!current}
      className={cn('absolute left-1/2 top-1/2', !current && 'cursor-pointer')}
      style={{ width: size.width, height: size.height, marginLeft: -size.width / 2, marginTop: -size.height / 2 - LIFT }}
    >
      {/* Cień w kolorach miniatury */}
      {near && (
        <img
          src={small(item)}
          alt=""
          className={cn(
            'pointer-events-none absolute inset-x-[5%] -bottom-[5%] top-[18%] h-[87%] w-[90%] object-cover blur-[38px] saturate-150 transition-opacity duration-700',
            current && shown ? 'opacity-50 dark:opacity-40' : 'opacity-0'
          )}
        />
      )}
      <div data-frame className="relative h-full w-full overflow-hidden rounded-[16px] bg-ink md:rounded-[24px]">
        <div data-image className="h-full w-full">
          {/* Najpierw obrazek z siatki (już wczytany), na nim duży AVIF; starsze przeglądarki dostają WebP 960 px */}
          <img {...gridImage(item)} sizes="(min-width: 1024px) 365px, 47vw" alt={current ? alt : ''} draggable={false} className="h-full w-full object-cover" />
          {hd && (
            <picture className="contents">
              <source type="image/avif" srcSet={large(item)} />
              <img
                src={`${item.src}-960.webp`}
                alt=""
                draggable={false}
                decoding="async"
                onLoad={() => setReady(true)}
                className={cn('absolute inset-0 h-full w-full object-cover transition-opacity duration-300', ready ? 'opacity-100' : 'opacity-0')}
              />
            </picture>
          )}
        </div>
      </div>
    </div>
  );
};

const Lightbox = ({ items, startIndex, getThumb, altFor, labelFor, onReach, onClose, t }) => {
  const [index, setIndex] = useState(startIndex); // rząd się zapętla, więc numer może wyjść poza listę
  const [shown, setShown] = useState(false);      // tło i przyciski
  const [landed, setLanded] = useState(false);    // miniatury są już na łuku
  const [size, setSize] = useState(measure);
  const dialogRef = useRef(null);
  const veilRef = useRef(null);
  const stageRef = useRef(null);
  const slides = useRef(new Map());               // numer -> element
  const geo = useRef(size);
  const row = useRef({ pos: startIndex, target: startIndex, speed: 0, pull: 0, pullSpeed: 0, frame: 0, drag: null, ready: false, closing: false });
  const reduced = prefersReducedMotion();
  const itemAt = useCallback((v) => items[mod(v, items.length)], [items]);
  const item = itemAt(index);

  // Ustawia wszystkie miniatury według bieżącego położenia rzędu
  const place = useCallback(() => {
    const { pos, pull } = row.current;
    slides.current.forEach((el, v) => {
      const d = v - pos;
      el.style.transform = onArc(geo.current, d, pull);
      el.style.zIndex = 10 - Math.round(Math.abs(d));
      part(el, 'image').style.opacity = fadeAt(d);
    });
    veilRef.current.style.opacity = pull > 0 ? 1 - Math.min(0.75, pull / 380) : '';
  }, []);

  useLayoutEffect(() => {
    geo.current = size;
    place();
  }, [index, size, place]);

  // Pętla sprężyny: dociąga rząd do `target`, a ściągnięty palcem z powrotem na środek
  const run = useCallback(() => {
    const r = row.current;
    cancelAnimationFrame(r.frame);
    if (!r.ready) return; // jeszcze lecą z siatki – ruszymy po wylądowaniu
    if (reduced) {
      r.pos = r.target;
      place();
      return setIndex(r.target);
    }
    let last = performance.now();
    const tick = (now) => {
      const dt = clamp((now - last) / 1000, 0, 0.032) / 4;
      last = now;
      for (let i = 0; i < 4; i++) {
        r.speed += (-STIFFNESS * (r.pos - r.target) - DAMPING * r.speed) * dt;
        r.pos += r.speed * dt;
        r.pullSpeed += (-STIFFNESS * r.pull - DAMPING * r.pullSpeed) * dt;
        r.pull += r.pullSpeed * dt;
      }
      const still = Math.abs(r.pos - r.target) < 0.0004 && Math.abs(r.speed) < 0.004 && Math.abs(r.pull) < 0.2 && Math.abs(r.pullSpeed) < 2;
      if (still) Object.assign(r, { pos: r.target, speed: 0, pull: 0, pullSpeed: 0 });
      place();
      setIndex(Math.round(r.pos));
      if (!still) r.frame = requestAnimationFrame(tick);
    };
    r.frame = requestAnimationFrame(tick);
  }, [place, reduced]);

  const goTo = useCallback(
    (v) => {
      if (row.current.closing) return;
      row.current.target = v;
      run();
    },
    [run]
  );
  const move = useCallback((d) => goTo(Math.round(row.current.target) + d), [goTo]);

  // --- OTWARCIE --- miniatury wylatują ze swoich miejsc w siatce
  useLayoutEffect(() => {
    // Blokada przewijania PRZED pomiarem, żeby zniknięcie paska przewijania niczego nie przesunęło
    lockScroll(true);
    const page = document.getElementById('root');
    page.inert = true;
    dialogRef.current.focus({ preventScroll: true });

    const r = row.current;
    const borrowed = [];
    const flights = [];
    let origin;
    const land = () => {
      borrowed.forEach((thumb) => (thumb.style.visibility = ''));
      r.ready = true;
      setLanded(true);
      if (r.target !== r.pos) run();
    };

    if (reduced) land();
    else {
      const g = geo.current;
      const centre = stageCentre(stageRef.current);
      slides.current.forEach((el, v) => {
        const d = v - startIndex;
        const thumb = getThumb(itemAt(v).id);
        const rect = rectOf(thumb);
        const timing = { duration: OPEN_MS, delay: Math.abs(d) * 45, easing: SPRING, fill: 'backwards' };
        const from = rect ? { transform: inGrid(g, rect, centre), opacity: 1 } : { transform: onArc(g, d + Math.sign(d)), opacity: 0 };
        flights.push(el.animate([from, { transform: onArc(g, d), opacity: 1 }], timing));
        if (!rect) return;
        if (d === 0) origin = rect;
        const frame = part(el, 'frame');
        flights.push(frame.animate([{ borderRadius: cornerAt(g, rect, thumb) }, { borderRadius: getComputedStyle(frame).borderRadius }], timing));
        flights.push(part(el, 'image').animate([{ opacity: 1 }, { opacity: fadeAt(d) }], { ...timing, easing: 'ease' }));
        thumb.style.visibility = 'hidden';
        borrowed.push(thumb);
      });
      Promise.all(flights.map((a) => a.finished)).then(land, () => {});
    }

    const id = requestAnimationFrame(() => {
      setShown(true);
      if (origin) rippleFrom(origin.left + origin.width / 2, origin.top + origin.height / 2);
    });
    return () => {
      // Sprzątanie (w trybie deweloperskim React uruchamia ten efekt dwa razy)
      cancelAnimationFrame(id);
      cancelAnimationFrame(r.frame);
      flights.forEach((a) => a.cancel());
      borrowed.forEach((thumb) => (thumb.style.visibility = ''));
      page.inert = false;
      lockScroll(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // --- ZAMKNIĘCIE --- miniatury wracają do siatki
  const close = useCallback(() => {
    const r = row.current;
    if (r.closing) return;
    r.closing = true;
    r.drag = null;
    cancelAnimationFrame(r.frame);
    const middle = Math.round(r.pos);
    const id = itemAt(middle).id;
    const finish = () => {
      document.getElementById('root').inert = false; // zanim fokus wróci na miniaturę w siatce
      onClose(id);
    };
    if (reduced) return finish();

    // Za zasłoną przewijamy stronę tak, żeby miniatura miała dokąd wrócić
    const home = getThumb(id);
    const box = home?.getBoundingClientRect();
    if (box && (box.top < 90 || box.bottom > window.innerHeight - 20)) jumpTo(home);

    const g = geo.current;
    const centre = stageCentre(stageRef.current);
    const timing = { duration: CLOSE_MS, easing: CLOSE_EASE, fill: 'forwards' };
    const borrowed = [];
    const flights = [];
    slides.current.forEach((el, v) => {
      const d = v - middle;
      const thumb = getThumb(itemAt(v).id);
      const rect = rectOf(thumb);
      const frame = part(el, 'frame');
      const image = part(el, 'image');
      // Zamknięcie w trakcie otwierania zaczyna się od miejsca, w którym miniatura właśnie jest
      const flying = el.getAnimations().length > 0;
      const from = { transform: flying ? getComputedStyle(el).transform : el.style.transform, opacity: getComputedStyle(el).opacity };
      const corner = getComputedStyle(frame).borderRadius;
      const fade = getComputedStyle(image).opacity;
      [el, frame, image].forEach((node) => node.getAnimations().forEach((a) => a.cancel()));

      let to = { transform: onArc(g, d + Math.sign(d)), opacity: 0 };
      if (rect) to = { transform: inGrid(g, rect, centre), opacity: 1 };
      else if (d === 0) to = { transform: tf(g, { y: 36, s: 0.92 }), opacity: 0 };
      flights.push(el.animate([from, to], timing));
      if (!rect) return;
      frame.animate([{ borderRadius: corner }, { borderRadius: cornerAt(g, rect, thumb) }], timing);
      image.animate([{ opacity: fade }, { opacity: 1 }], timing);
      thumb.closest('.reveal')?.classList.remove('reveal'); // mogła jeszcze nie wjechać przy przewijaniu
      thumb.style.visibility = 'hidden';
      borrowed.push(thumb);
    });
    setShown(false);

    const done = () => {
      borrowed.forEach((thumb) => (thumb.style.visibility = ''));
      finish();
    };
    Promise.all(flights.map((a) => a.finished)).then(done, done);
  }, [getThumb, itemAt, onClose, reduced]);

  // Przycisk i gest "wstecz" zamykają podgląd zamiast opuszczać stronę
  const closeRef = useRef(close);
  useEffect(() => {
    closeRef.current = close;
  }, [close]);
  useEffect(() => {
    const { history } = window;
    const onBack = () => closeRef.current();
    history.scrollRestoration = 'manual'; // stronę ustawiamy sami (patrz close)
    if (!history.state?.viewer) history.pushState({ viewer: true }, '');
    window.addEventListener('popstate', onBack);
    return () => {
      window.removeEventListener('popstate', onBack);
      history.scrollRestoration = 'auto';
    };
  }, []);
  const dismiss = useCallback(() => {
    const r = row.current;
    if (r.leaving) return; // history.back() działa z opóźnieniem – drugie wywołanie opuściłoby stronę
    r.leaving = true;
    if (!window.history.state?.viewer) return close();
    window.history.back();
    setTimeout(() => closeRef.current(), 250); // gdyby zdarzenie popstate nie przyszło
  }, [close]);

  useEffect(() => {
    onReach(mod(index, items.length));
  }, [index, items.length, onReach]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') dismiss();
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') move(1);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') move(-1);
    };
    const onResize = () => setSize(measure());
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [dismiss, move]);

  // Kółko myszy i gładzik: rząd jedzie za ruchem, a po chwili staje na najbliższej miniaturze
  useEffect(() => {
    const dialog = dialogRef.current;
    let sum = 0;
    let start = 0;
    let timer;
    const onWheel = (e) => {
      if (e.ctrlKey) return; // powiększanie strony
      e.preventDefault();
      const r = row.current;
      if (r.closing || r.drag || !r.ready) return;
      const unit = geo.current.step;
      if (!sum) start = Math.round(r.target);
      sum += (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * (e.deltaMode === 1 ? 16 : 1);
      if (!reduced) goTo(start + clamp(sum / unit, -3, 3));
      clearTimeout(timer);
      timer = setTimeout(() => {
        const steps = Math.abs(sum) < 30 ? 0 : Math.max(1, Math.round(Math.abs(sum) / unit));
        goTo(start + Math.sign(sum) * Math.min(3, steps));
        sum = 0;
      }, 90);
    };
    dialog.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      clearTimeout(timer);
      dialog.removeEventListener('wheel', onWheel);
    };
  }, [goTo, reduced]);

  // --- MYSZ I PALEC --- wzdłuż rzędu: następne miniatury, dotknięcie tła: zamknięcie.
  // Gdy rząd biegnie w poziomie, palcem można go też ściągnąć w dół, żeby zamknąć.
  const onPointerDown = (e) => {
    const r = row.current;
    if (r.closing || e.button || !e.isPrimary) return;
    cancelAnimationFrame(r.frame);
    r.speed = 0;
    r.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, pos: r.pos, lastX: e.clientX, lastY: e.clientY, at: e.timeStamp, slide: e.target.closest('[data-slide]')?.dataset.slide };
  };
  const onPointerMove = (e) => {
    const r = row.current;
    const g = r.drag;
    if (!g || e.pointerId !== g.id || !r.ready) return;
    const dx = e.clientX - g.x;
    const dy = e.clientY - g.y;
    if (!g.axis) {
      if (Math.hypot(dx, dy) < 6) return;
      const down = Math.abs(dy) > Math.abs(dx);
      if (geo.current.vertical) g.axis = down ? 'row' : 'none';
      else g.axis = down && e.pointerType !== 'mouse' ? 'pull' : 'row';
      stageRef.current.setPointerCapture(e.pointerId);
      Object.assign(g, { x: e.clientX, y: e.clientY });
      return;
    }
    const dt = Math.max(1, e.timeStamp - g.at) / 1000;
    if (g.axis === 'row') {
      const { step, vertical } = geo.current;
      r.pos = g.pos - (vertical ? dy : dx) / step;
      if (!reduced) r.speed = r.speed * 0.5 - ((vertical ? e.clientY - g.lastY : e.clientX - g.lastX) / step / dt) * 0.5;
      setIndex(Math.round(r.pos));
    } else if (g.axis === 'pull') {
      r.pull = dy > 0 ? dy : dy * 0.2;
      r.pullSpeed = r.pullSpeed * 0.5 + ((e.clientY - g.lastY) / dt) * 0.5;
    }
    Object.assign(g, { lastX: e.clientX, lastY: e.clientY, at: e.timeStamp });
    place();
  };
  const onPointerUp = (e) => {
    const r = row.current;
    const g = r.drag;
    if (!g || e.pointerId !== g.id) return;
    r.drag = null;
    const cancelled = e.type === 'pointercancel';
    if (e.timeStamp - g.at > 90) Object.assign(r, { speed: 0, pullSpeed: 0 }); // palec zatrzymał się przed puszczeniem
    if (g.axis === 'pull') {
      if (!cancelled && (r.pull > 110 || (r.pull > 30 && r.pullSpeed > 700))) return dismiss();
      return run();
    }
    if (g.axis === 'row') {
      // Wystarczy przesunąć o 15% szerokości (albo szybko machnąć), żeby przejść dalej
      const moved = r.pos - g.pos + r.speed * 0.18;
      const steps = Math.abs(moved) < 0.15 ? 0 : clamp(Math.round(Math.abs(moved)), 1, 3);
      return goTo(Math.round(g.pos) + Math.sign(moved) * steps);
    }
    if (cancelled || g.axis) return run();
    if (g.slide === undefined) return r.ready ? dismiss() : undefined; // drugie kliknięcie dwukliku nie zamyka
    goTo(Number(g.slide));
  };

  const appear = shown ? 'translate-y-0 opacity-100 delay-200 duration-500' : 'opacity-0 duration-200';
  const Previous = size.vertical ? ChevronUp : ChevronLeft;
  const Next = size.vertical ? ChevronDown : ChevronRight;
  const round = 'grid place-items-center rounded-full text-paper transition-colors duration-300 hover:text-signal-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal';

  return createPortal(
    <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={t.portfolio.title} tabIndex={-1} className="fixed inset-0 z-[60] overflow-hidden outline-none">
      {/* To samo tło, co na stronie: treść znika, a zostaje tylko siatka i miniatury */}
      <div ref={veilRef} className={cn('absolute inset-0 isolate transition-opacity', shown ? 'opacity-100 duration-500' : 'opacity-0 duration-[420ms]')}>
        <Backdrop />
      </div>

      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="absolute inset-0 isolate cursor-grab touch-pinch-zoom select-none active:cursor-grabbing"
      >
        {Array.from({ length: size.sides * 2 + 1 }, (_, i) => index - size.sides + i).map((v) => (
          <Slide
            key={v}
            v={v}
            item={itemAt(v)}
            alt={altFor(itemAt(v))}
            size={size}
            current={v === index}
            near={Math.abs(v - index) <= 1}
            hd={v === index || (landed && Math.abs(v - index) === 1)}
            shown={shown}
            slides={slides}
          />
        ))}
      </div>

      <button
        onClick={dismiss}
        aria-label={t.portfolio.close}
        className={cn(round, 'absolute right-4 top-4 h-12 w-12 bg-ink-900 shadow-soft transition-[opacity,color] md:right-6 md:top-6', appear)}
      >
        <X size={22} />
      </button>

      <div className={cn('pointer-events-none absolute inset-x-0 bottom-[max(1.5rem,env(safe-area-inset-bottom))] flex justify-center transition-[opacity,transform] ease-out md:bottom-8', appear, !shown && 'translate-y-3')}>
        <div className="pointer-events-auto flex items-center rounded-full bg-ink-900 p-1.5 shadow-card">
          <button onClick={() => move(-1)} aria-label={t.portfolio.prev} className={cn(round, 'h-11 w-11 hover:bg-ink-800')}>
            <Previous size={21} />
          </button>
          <p aria-live="polite" className="min-w-[178px] whitespace-nowrap px-1 text-center text-[15px] font-semibold tracking-[-0.01em]">
            {labelFor(item)}
            <span className="ml-2.5 font-medium tabular-nums text-paper-dim">
              {mod(index, items.length) + 1} / {items.length}
            </span>
          </p>
          <button onClick={() => move(1)} aria-label={t.portfolio.next} className={cn(round, 'h-11 w-11 hover:bg-ink-800')}>
            <Next size={21} />
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default Lightbox;
