import React, { useLayoutEffect, useRef, useState } from 'react';
import { cn } from './UI';

// Odręczne kreski w stylu "czerwone kółko i strzałka" z miniatur.
// Celowo krzywe. Rysują się same, gdy rodzic z data-reveal wjedzie na ekran.
const SHAPES = {
  // Kółko z niedomkniętą pętlą, jak rysowane jednym ruchem
  circle: {
    viewBox: '0 0 220 110',
    paths: ['M158 14 C 104 0, 26 10, 12 50 C 0 86, 66 104, 124 100 C 184 96, 214 68, 206 40 C 198 14, 150 4, 98 10'],
  },
  // Strzałka wygięta w dół w lewo (końcówka u dołu)
  arrow: {
    viewBox: '0 0 120 120',
    paths: ['M108 10 C 84 18, 46 36, 26 98', 'M10 80 C 16 88, 22 96, 26 102 C 34 94, 42 88, 50 84'],
  },
  // Strzałka z zawijasem
  curl: {
    viewBox: '0 0 140 120',
    paths: [
      'M10 18 C 52 4, 92 18, 78 44 C 68 62, 44 52, 54 36 C 64 22, 104 30, 116 70 C 120 84, 120 96, 118 106',
      'M102 92 C 108 98, 114 104, 118 108 C 124 100, 128 94, 134 88',
    ],
  },
  // Podwójne podkreślenie
  underline: {
    viewBox: '0 0 200 24',
    paths: ['M4 14 C 50 6, 124 4, 196 9', 'M24 20 C 80 14, 136 14, 176 17'],
  },
};

// fit="none" rozciąga kształt do pudełka (kółko wokół liczby, podkreślenie pod słowem),
// domyślnie kształt zachowuje proporcje. Grubość linii przeliczamy tak, by na ekranie
// zawsze miała `strokeWidth` px – bez vector-effect, który psuł rysowanie (przerwy w linii).
export const Scribble = ({ shape, className, strokeWidth = 3, fit = 'meet' }) => {
  const { viewBox, paths } = SHAPES[shape];
  const [, , vbW, vbH] = viewBox.split(' ').map(Number);
  const ref = useRef(null);
  const [sw, setSw] = useState(strokeWidth);

  useLayoutEffect(() => {
    const el = ref.current;
    const update = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (!w || !h) return;
      const sx = w / vbW;
      const sy = h / vbH;
      const scale = fit === 'none' ? (shape === 'underline' ? sy : Math.sqrt(sx * sy)) : Math.min(sx, sy);
      setSw(strokeWidth / scale);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [shape, fit, strokeWidth, vbW, vbH]);

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      fill="none"
      aria-hidden="true"
      preserveAspectRatio={fit === 'none' ? 'none' : 'xMidYMid meet'}
      className={cn('overflow-visible text-signal', className)}
    >
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength="1"
          className={cn('draw', i > 0 && 'draw-2')}
          stroke="currentColor"
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
};

// Dopisek "długopisem"
export const Note = ({ children, className }) => (
  <span className={cn('write inline-block whitespace-pre-line font-hand font-normal normal-case tracking-normal text-[22px] md:text-[26px] leading-[1.05] text-signal', className)}>
    {children}
  </span>
);

// Tekst z fragmentem w *gwiazdkach* podkreślonym odręcznie
export const Marked = ({ text }) => {
  if (typeof text !== 'string' || !text.includes('*')) return text;
  return text.split(/(\*[^*]+\*)/).map((part, i) =>
    part.startsWith('*') ? (
      <span key={i} className="relative inline-block">
        {part.slice(1, -1)}
        <Scribble shape="underline" fit="none" className="absolute -bottom-[0.18em] left-[-4%] h-[0.22em] w-[108%]" strokeWidth={4} />
      </span>
    ) : (
      part
    )
  );
};
