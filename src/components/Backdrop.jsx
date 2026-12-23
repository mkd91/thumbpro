import React, { useEffect, useRef } from 'react';
import { isFinePointer, prefersReducedMotion } from '../lib/motion';

const FADE = 0.945;        // ile jasności zostaje po 1/60 s
const SOFT_IN = 0.16;      // tempo zapalania (też na 1/60 s)
const RIPPLE_STEP = 68;    // ms na jedną komórkę odległości od kliknięcia
const RIPPLE_REACH = 7;    // zasięg fali w komórkach

const cssVar = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

// Tło całej strony: biel przechodząca w bardzo jasny pomarańcz, dwie płynące plamy światła i siatka 16:9.
// Komórki siatki zapalają się pod myszą, przy kliknięciu w tło i co jakiś czas same.
const Backdrop = () => {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduced = prefersReducedMotion();
    const cells = new Map(); // "kolumna,rząd" -> { v: jasność, goal, at: kiedy się zapala }
    let w, h, cellW, cellH, offsetX, frame, ambient, time, color, strength;
    let last = '';

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      cellW = w < 768 ? 96 : 128;
      cellH = (cellW * 9) / 16;
      // Środek ekranu = środek komórki; pełne piksele, żeby linie były ostre
      // (przy zablokowanym przewijaniu miejsce po pasku zajmuje margines – patrz lockScroll)
      const page = document.documentElement.clientWidth - (parseFloat(document.body.style.paddingRight) || 0);
      offsetX = (Math.round((page - cellW) / 2) % cellW) - cellW;
      root.style.setProperty('--cell-w', `${cellW}px`);
      root.style.setProperty('--cell-h', `${cellH}px`);
      root.style.setProperty('--grid-x', `${offsetX}px`);
      // Komórki leżą na pełnych pikselach, więc wystarcza zwykła rozdzielczość (lżej dla telefonu)
      canvas.width = w;
      canvas.height = h;
    };

    const draw = (now) => {
      const steps = Math.min(4, (now - (time ?? now - 16)) / 16.7); // ten sam rytm na ekranach 60 i 120 Hz
      time = now;
      ctx.clearRect(0, 0, w, h);
      cells.forEach((cell, key) => {
        if (now >= cell.at) {
          if (cell.goal > cell.v) {
            cell.v += (cell.goal - cell.v) * (1 - (1 - SOFT_IN) ** steps);
            if (cell.goal - cell.v < 0.03) cell.goal = 0;
          } else {
            cell.v *= FADE ** steps;
          }
          if (cell.goal === 0 && cell.v < 0.01) return cells.delete(key);
        }
        const [col, row] = key.split(',').map(Number);
        ctx.fillStyle = `rgba(${color},${(cell.v * strength).toFixed(4)})`;
        ctx.fillRect(offsetX + col * cellW + 1, row * cellH + 1, cellW - 1, cellH - 1);
      });
      // Pętla działa tylko wtedy, gdy coś się świeci
      frame = cells.size ? requestAnimationFrame(draw) : undefined;
    };

    const light = (col, row, goal, at = 0) => {
      const key = `${col},${row}`;
      const cell = cells.get(key) ?? { v: 0, goal: 0, at };
      cell.goal = Math.max(cell.goal, goal);
      cells.set(key, cell);
      if (frame) return;
      time = undefined;
      color = cssVar('--signal').split(/\s+/).join(',');
      strength = parseFloat(cssVar('--cell'));
      frame = requestAnimationFrame(draw);
    };

    const cellAt = (x, y) => [Math.floor((x - offsetX) / cellW), Math.floor(y / cellH)];

    const ripple = (x, y) => {
      const [c, r] = cellAt(x, y);
      const now = performance.now();
      for (let dc = -7; dc <= 7; dc++) {
        for (let dr = -7; dr <= 7; dr++) {
          const dist = Math.hypot(dc, dr);
          if (dist > RIPPLE_REACH) continue;
          light(c + dc, r + dr, 1 - dist / (RIPPLE_REACH + 1), now + dist * RIPPLE_STEP);
        }
      }
    };

    const onMove = (e) => {
      const [c, r] = cellAt(e.clientX, e.clientY);
      if (`${c},${r}` === last) return;
      last = `${c},${r}`;
      light(c, r, 0.85);
    };
    const onDown = (e) => {
      if (!e.target.closest('a, button, input, textarea, label, [role=dialog], .card')) ripple(e.clientX, e.clientY);
    };
    const onRipple = (e) => ripple(e.detail.x, e.detail.y);

    // Bez myszy (telefon) i w bezruchu tło też delikatnie żyje
    const schedule = () => {
      ambient = setTimeout(() => {
        if (!document.hidden) light(Math.floor(Math.random() * Math.ceil(w / cellW + 1)), Math.floor(Math.random() * Math.ceil(h / cellH)), 0.55);
        schedule();
      }, 900 + Math.random() * 1500);
    };

    resize();
    window.addEventListener('resize', resize);
    if (!reduced) {
      schedule();
      window.addEventListener('grid-ripple', onRipple);
      window.addEventListener('pointerdown', onDown, { passive: true });
      if (isFinePointer()) window.addEventListener('pointermove', onMove, { passive: true });
    }

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(ambient);
      window.removeEventListener('resize', resize);
      window.removeEventListener('grid-ripple', onRipple);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div ref={rootRef} aria-hidden="true" className="page-bg pointer-events-none fixed inset-x-0 top-0 -z-10 h-[100lvh] min-h-screen overflow-hidden">
      <div className="page-glow absolute -bottom-[38%] left-[4%] h-[80%] w-[70%] animate-drift" />
      <div className="page-glow absolute -bottom-[46%] right-[0%] h-[90%] w-[62%] animate-drift [animation-direction:alternate-reverse] [animation-duration:31s]" />
      <canvas ref={canvasRef} className="absolute left-0 top-0 [image-rendering:pixelated]" />
      <div className="page-grid absolute inset-0" />
    </div>
  );
};

export default Backdrop;
