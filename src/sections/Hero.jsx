import React, { useEffect, useMemo, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { isFinePointer, prefersReducedMotion, clamp } from '../lib/motion';
import { small } from '../lib/images';
import { Note, Scribble } from '../components/Hand';
import { cn } from '../components/UI';

const COLUMNS = 7;
const MIN_PER_COLUMN = 10; // tyle miniatur wystarcza, żeby kolumna była dłuższa od ekranu

// Dzieli miniatury na kolumny. Gdy jest ich mało (CS2, vlogi), każda kolumna dostaje wszystkie,
// ale zaczyna w innym miejscu, żeby ta sama miniatura nie powtarzała się obok siebie.
const toColumns = (items) =>
  Array.from({ length: COLUMNS }, (_, col) => {
    const column =
      items.length >= COLUMNS * 3
        ? items.filter((_, i) => i % COLUMNS === col)
        : items.map((_, i) => items[(i + col * 3) % items.length]);
    const repeats = Math.ceil(MIN_PER_COLUMN / column.length);
    return Array.from({ length: repeats }, () => column).flat();
  });

// Długie nazwy gier (np. "de Marvel Rivals") muszą zmieścić się w jednej linii: rozmiar liczymy
// z liczby znaków. Kroju "poster" jeden znak ma średnio ok. 0.44em szerokości.
const fitTitle = (title, highlight) => {
  const longest = Math.max(title[0].length, title[1].length + 1 + highlight.length);
  const width = (longest * 0.44 + 0.6).toFixed(2); // w em, z zapasem na pomarańczowe tło
  return `clamp(2.5rem, min(calc((100vw - 2.5rem) / ${width}), ${Math.floor(1240 / width)}px), 11.5rem)`;
};

// Kursor myszy "klikający" w wyróżnione słowo
const ClickPointer = () => (
  <span aria-hidden="true" className="pointer-events-none absolute -bottom-[0.32em] -right-[0.18em] h-[0.42em] w-[0.42em]">
    <span className="absolute -left-[0.12em] -top-[0.12em] h-[0.3em] w-[0.3em] rounded-full border-[0.035em] border-paper animate-ripple" />
    <svg viewBox="0 0 24 24" className="relative h-full w-full animate-click origin-top-left drop-shadow-[0_0.05em_0.08em_rgba(0,0,0,0.5)]">
      <path d="M4 2.5 20 13l-7.2 1.4L9.2 21.5z" fill="#ece9e2" stroke="#0c0c0b" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  </span>
);

// Ściana miniatur z nagłówkiem. `compact` – niższa wersja na strony gier.
const Hero = ({ title, highlight, desc, note, wall, secondary, compact = false }) => {
  const { t } = useLanguage();
  const sectionRef = useRef(null);
  const wallRef = useRef(null);
  const contentRef = useRef(null);
  const columns = useMemo(() => toColumns(wall), [wall]);

  useEffect(() => {
    const section = sectionRef.current;
    const wallEl = wallRef.current;
    const content = contentRef.current;
    const reduced = prefersReducedMotion();
    const fine = isFinePointer();

    const rect = { w: section.offsetWidth, h: section.offsetHeight };
    const light = { x: rect.w * 0.68, y: rect.h * 0.42 };
    const target = { ...light };
    let pointerActive = false;
    let visible = true;
    let frame;

    const onResize = () => {
      rect.w = section.offsetWidth;
      rect.h = section.offsetHeight;
    };
    const onMove = (e) => {
      const r = section.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      pointerActive = true;
    };
    const onLeave = () => (pointerActive = false);

    const tick = (time) => {
      if (visible) {
        // Latarka: za myszą, a bez myszy (telefon) powoli dryfuje
        if (!pointerActive || !fine) {
          target.x = rect.w * (0.5 + 0.32 * Math.sin(time * 0.00031));
          target.y = rect.h * (0.42 + 0.18 * Math.sin(time * 0.00053));
        }
        const ease = reduced ? 1 : 0.09;
        light.x += (target.x - light.x) * ease;
        light.y += (target.y - light.y) * ease;
        section.style.setProperty('--mx', `${light.x}px`);
        section.style.setProperty('--my', `${light.y}px`);

        // Przewijanie: ściana się prostuje i przybliża, treść odjeżdża w górę
        if (!reduced) {
          const p = clamp(window.scrollY / rect.h);
          wallEl.style.setProperty('--rx', `${26 - 18 * p}deg`);
          wallEl.style.setProperty('--s', `${1.12 + 0.3 * p}`);
          content.style.transform = `translate3d(0, ${-p * 140}px, 0)`;
          content.style.opacity = `${1 - p * 1.4}`;
        }
      }
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    observer.observe(section);
    window.addEventListener('resize', onResize);
    section.addEventListener('pointermove', onMove);
    section.addEventListener('pointerleave', onLeave);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const spotlight =
    'radial-gradient(circle at var(--mx, 68%) var(--my, 42%), transparent 0, transparent 110px, #000 min(46vw, 420px))';

  return (
    <section
      id="top"
      ref={sectionRef}
      className={cn('relative overflow-hidden', compact ? 'h-[78svh] min-h-[560px]' : 'h-[100svh] min-h-[640px]')}
    >
      {/* ŚCIANA MINIATUR */}
      <div aria-hidden="true" className="absolute inset-0 [perspective:1400px]">
        <div
          ref={wallRef}
          className="absolute left-1/2 top-1/2 flex gap-3 md:gap-5"
          style={{
            '--rx': '26deg',
            '--s': '1.12',
            transform: 'translate(-50%, -50%) rotateX(var(--rx)) rotateZ(-12deg) scale(var(--s))',
          }}
        >
          {columns.map((column, i) => (
            <div key={i} className="relative h-[150vh] w-[180px] md:w-[300px] shrink-0">
              <div
                className="absolute inset-x-0 top-0 flex flex-col gap-3 md:gap-5 animate-column"
                style={{
                  animationDuration: `${70 + (i % 3) * 18}s`,
                  animationDirection: i % 2 ? 'reverse' : 'normal',
                }}
              >
                {/* Lista zdublowana dla płynnej pętli */}
                {[...column, ...column].map((item, j) => (
                  <img
                    key={j}
                    src={small(item)}
                    alt=""
                    decoding="async"
                    fetchPriority="low"
                    className="aspect-video w-full rounded-md object-cover bg-ink-900"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Przyciemnienie: stałe + mocniejsze poza "latarką" */}
      <div className="absolute inset-0 bg-ink/50" />
      <div
        className="absolute inset-0 bg-ink/75"
        style={{ maskImage: spotlight, WebkitMaskImage: spotlight }}
      />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-ink via-ink/80 to-transparent" />

      {/* Odręczny dopisek autora */}
      {note && (
        <div
          data-reveal="draw"
          style={{ '--d': '1300ms' }}
          className="pointer-events-none absolute right-[6%] top-[18%] z-10 hidden md:flex flex-col items-end"
        >
          <Note className="rotate-[4deg] text-[30px] md:text-[32px]">{note}</Note>
          <Scribble shape="arrow" className="mr-24 mt-1 h-20 w-20" />
        </div>
      )}

      {/* TREŚĆ */}
      <div
        ref={contentRef}
        className="relative z-10 container-site flex h-full flex-col justify-end pb-10 md:pb-14 pt-28 will-change-transform"
      >
        <h1
          className="poster text-[clamp(4.25rem,12.5vw,13.5rem)] [text-shadow:var(--hero-shadow)]"
          style={compact ? { fontSize: fitTitle(title, highlight) } : undefined}
        >
          <span className="block overflow-hidden pt-[0.06em]">
            <span className="block animate-rise [animation-delay:0.1s]">{title[0]}</span>
          </span>{' '}
          <span className="block">
            <span className="inline-block overflow-hidden pt-[0.06em] align-bottom">
              <span className="inline-block animate-rise [animation-delay:0.22s]">{title[1]}</span>
            </span>{' '}
            <span className="relative inline-block animate-fade [animation-delay:0.55s]">
              <span className="relative inline-block -rotate-2 bg-signal px-[0.1em] pt-[0.06em] text-night [text-shadow:none]">
                {highlight}
              </span>
              <ClickPointer />
            </span>
          </span>
        </h1>

        <div className="mt-10 md:mt-12 grid gap-8 md:grid-cols-12 md:items-end animate-fade [animation-delay:0.75s]">
          <p className="md:col-span-6 lg:col-span-5 text-lg md:text-xl leading-relaxed text-paper/75">{desc}</p>
          <div className="md:col-span-6 lg:col-span-7 flex flex-wrap items-center gap-3 md:justify-end max-sm:[&>a]:flex-1 max-sm:[&>a]:whitespace-nowrap max-sm:[&>a]:px-3">
            <a href="#contacto" className="btn-primary group">
              {t.hero.btnPrimary}
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href={secondary.href} className="btn-ghost bg-ink/40 backdrop-blur-sm">
              {secondary.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
