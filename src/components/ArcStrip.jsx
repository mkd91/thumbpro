import React, { useEffect, useRef, useState } from 'react';
import { cn } from './UI';
import { gridImage } from '../lib/images';
import { prefersReducedMotion } from '../lib/motion';

const SLOTS = 9;            // tyle miniatur jest naraz na łuku (na ekranie widać 4–6)
const STEP = 18;            // stopnie między miniaturami
const SECONDS_PER_SLOT = 9;

// Jedno miejsce na łuku. Po każdym przejeździe (poza ekranem) dostaje następną miniaturę z listy.
const Slot = ({ items, index }) => {
  const [turn, setTurn] = useState(0);
  const item = items[(index + turn * SLOTS) % items.length];

  return (
    <div
      className="arc-slot absolute left-1/2 top-1/2 -ml-[calc(var(--w)/2)] -mt-[calc(var(--w)*9/32)] w-[var(--w)]"
      style={{ '--i': index }}
      onAnimationIteration={() => setTurn((t) => t + 1)}
    >
      <img
        {...gridImage(item)}
        sizes="(min-width: 1500px) 27vw, (min-width: 768px) 400px, 210px"
        alt=""
        draggable={false}
        decoding="async"
        className="aspect-video w-full rounded-[calc(var(--w)*0.045)] object-cover shadow-thumb"
      />
    </div>
  );
};

// Miniatury na zakrzywionym ekranie, jak w kinie. Jadą same; można je też przeciągnąć myszą albo palcem.
const ArcStrip = ({ items, className }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (prefersReducedMotion()) return;
    const animations = () => [...el.querySelectorAll('.arc-slot')].flatMap((slot) => slot.getAnimations());

    let drag = null;
    let frame;
    let speed = 0; // ms animacji na ms rzeczywistą (bezwładność po puszczeniu)

    const shift = (ms) => animations().forEach((a) => (a.currentTime += ms));
    const msPerPx = () => (SECONDS_PER_SLOT * 1000) / (parseFloat(getComputedStyle(el).getPropertyValue('--w-px')) || el.clientWidth * 0.28);

    const coast = (time) => {
      const dt = Math.min(40, time - (coast.last ?? time));
      coast.last = time;
      shift(speed * dt);
      speed *= Math.exp(-dt / 420);
      frame = Math.abs(speed) > 0.05 ? requestAnimationFrame(coast) : undefined;
    };

    const onDown = (e) => {
      if (e.button) return;
      cancelAnimationFrame(frame);
      drag = { x: e.clientX, t: e.timeStamp, scale: msPerPx() };
      speed = 0;
    };
    const onMove = (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      const dt = Math.max(1, e.timeStamp - drag.t);
      if (dx && !el.hasPointerCapture(e.pointerId)) el.setPointerCapture(e.pointerId);
      shift(-dx * drag.scale);
      speed = speed * 0.6 + ((-dx * drag.scale) / dt) * 0.4;
      drag.x = e.clientX;
      drag.t = e.timeStamp;
    };
    const onUp = () => {
      if (!drag) return;
      drag = null;
      coast.last = undefined;
      frame = requestAnimationFrame(coast);
    };

    // Poza ekranem nic się nie rusza
    const observer = new IntersectionObserver(([entry]) => el.classList.toggle('arc-paused', !entry.isIntersecting));
    observer.observe(el);
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "relative w-full cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing",
        "[mask-image:linear-gradient(to_right,transparent,#000_7%,#000_93%,transparent)]",
        className
      )}
      style={{
        '--w': 'clamp(270px, 27vw, 560px)',
        '--n': SLOTS,
        '--step': `${STEP}deg`,
        '--span': `${STEP * SLOTS}deg`,
        '--arc-time': `${SECONDS_PER_SLOT * SLOTS}s`,
        '--r': 'calc(var(--w) * 3.32)', // promień, przy którym między miniaturami zostaje ok. 5% szerokości
        '--dz': 'calc(var(--r) - var(--w) * 0.42)', // walec przysunięty tak, żeby środek był tuż za ekranem
        '--p': 'calc(var(--w) * 2.9)',
        height: 'calc(var(--w) * 0.86)',
      }}
    >
      {Array.from({ length: SLOTS }, (_, i) => (
        <Slot key={i} items={items} index={i} />
      ))}
    </div>
  );
};

export default ArcStrip;
