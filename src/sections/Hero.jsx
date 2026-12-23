import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import ArcStrip from '../components/ArcStrip';
import { Roll, cn } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';
import { prefersReducedMotion, rippleFrom } from '../lib/motion';

const WORD_DELAY = 90;
const CLICK_AT = 1750; // ms: kursor dojeżdża i "klika" (patrz cursor-in w tailwind.config.js)

// Długie nazwy gier (np. "de Marvel Rivals") muszą zmieścić się w jednej linii: rozmiar liczymy
// z liczby znaków. Kroju "poster" jeden znak ma średnio ok. 0.44em szerokości.
const fitTitle = (title, highlight) => {
  const longest = Math.max(title[0].length, title[1].length + 1 + highlight.length);
  const width = (longest * 0.44 + 0.7).toFixed(2); // w em, z zapasem na pomarańczowe tło i kursor
  return `clamp(2.5rem, min(calc((100vw - 2.5rem) / ${width}), ${Math.floor(1080 / width)}px), 8.75rem)`;
};

const Word = ({ index, children }) => (
  <span className="inline-block animate-word-in" style={{ animationDelay: `${80 + index * WORD_DELAY}ms` }}>
    {children}
  </span>
);

const Cursor = () => (
  <span aria-hidden="true" className="pointer-events-none absolute -bottom-[0.3em] -right-[0.2em] h-[0.4em] w-[0.4em]">
    <svg viewBox="0 0 24 24" className="h-full w-full origin-top-left animate-cursor-in drop-shadow-[0_0.04em_0.06em_rgba(60,26,6,0.35)] [animation-delay:750ms]">
      <path d="M4 2.5 20 13l-7.2 1.4L9.2 21.5z" fill="#fff" stroke="#1a0d05" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  </span>
);

// Nagłówek na środku i miniatury na zakrzywionym ekranie pod spodem
const Hero = ({ title, highlight, desc, strip, secondary, fit = false }) => {
  const { t } = useLanguage();
  const boxRef = useRef(null);
  const words = title[1].split(' ');

  // W chwili "kliknięcia" od wyróżnionego słowa rozchodzi się fala po siatce w tle
  useEffect(() => {
    if (prefersReducedMotion() || window.scrollY > 200) return;
    const id = setTimeout(() => {
      const r = boxRef.current.getBoundingClientRect();
      rippleFrom(r.right, r.bottom);
    }, CLICK_AT);
    return () => clearTimeout(id);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden pt-[7.5rem] text-center md:pt-[9.5rem]">
      <div className="container-site">
        <h1
          className={cn("poster mx-auto", !fit && "text-[min(18.8vw,6.5rem)] md:text-[clamp(5.5rem,9.7vw,8.75rem)]")}
          style={fit ? { fontSize: fitTitle(title, highlight) } : undefined}
        >
          <span className="block"><Word index={0}>{title[0]}</Word></span>{' '}
          <span className="block">
            {words.map((word, i) => (
              <React.Fragment key={i}><Word index={i + 1}>{word}</Word>{' '}</React.Fragment>
            ))}
            <span ref={boxRef} className={cn("relative inline-block animate-pop", !fit && "max-md:mt-[0.12em]")} style={{ animationDelay: `${140 + (words.length + 1) * WORD_DELAY}ms` }}>
              <span className="inline-block animate-press rounded-[0.12em] bg-signal px-[0.14em] pb-[0.02em] pt-[0.09em] text-night" style={{ animationDelay: `${CLICK_AT - 90}ms` }}>
                {highlight}
              </span>
              <Cursor />
            </span>
          </span>
        </h1>

        <p className="mx-auto mt-9 max-w-[50ch] animate-fade text-balance text-[17px] leading-relaxed text-paper-dim [animation-delay:480ms] md:mt-11 md:text-lg">{desc}</p>

        <div className="mt-8 flex animate-fade justify-center gap-2.5 [animation-delay:580ms] sm:gap-3 max-sm:[&>a]:flex-1 max-sm:[&>a]:px-3 max-sm:[&>a]:text-[15px]">
          <a href="#contacto" className="btn-primary group">
            <Roll>{t.hero.btnPrimary}</Roll>
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
          <a href={secondary.href} className="btn-ghost"><Roll>{secondary.label}</Roll></a>
        </div>
      </div>

      <ArcStrip items={strip} className="mt-6 animate-fade [animation-delay:520ms] md:mt-4" />
    </section>
  );
};

export default Hero;
