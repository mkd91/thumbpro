import React from 'react';
import { ArrowRight } from 'lucide-react';
import ArcStrip from '../components/ArcStrip';
import Backdrop from '../components/Backdrop';
import { Slab, Roll, Rule, cn } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

const WORD_DELAY = 90;
const CLICK_AT = 1750; // ms: kursor dojeżdża i "klika" (patrz cursor-in w tailwind.config.js)

// Długie nazwy (np. "entretenimiento y lifestyle") muszą zmieścić się w jednej linii: rozmiar liczymy
// z liczby znaków. Jeden znak nagłówka ma średnio ok. 0.56em szerokości.
const fitTitle = (title, highlight) => {
  const longest = Math.max(title[0].length, `${title[1]} ${highlight}`.trim().length);
  const width = (longest * 0.56 + 0.5).toFixed(2); // w em, z zapasem na kolorowe tło i kursor
  return `clamp(1.5rem, min(calc((100vw - 2.5rem) / ${width}), ${Math.floor(1040 / width)}px), 6rem)`;
};

const Word = ({ index, children }) => (
  <span className="inline-block animate-word-in" style={{ animationDelay: `${80 + index * WORD_DELAY}ms` }}>
    {children}
  </span>
);

const Cursor = () => (
  <span aria-hidden="true" className="pointer-events-none absolute -bottom-[0.3em] -right-[0.2em] h-[0.4em] w-[0.4em]">
    <svg viewBox="0 0 24 24" className="h-full w-full origin-top-left animate-cursor-in drop-shadow-[0_0.03em_0.05em_rgba(13,20,37,0.35)] [animation-delay:750ms]">
      <path d="M4 2.5 20 13l-7.2 1.4L9.2 21.5z" fill="#fff" stroke="#0d1425" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  </span>
);

// Nagłówek na środku i miniatury na zakrzywionym ekranie pod spodem
const Hero = ({ title, highlight, desc, strip, secondary, fit = false }) => {
  const { t } = useLanguage();
  const words = title[1].split(' ').filter(Boolean);

  return (
    <section id="top" className="relative pt-[8.25rem] text-center [overflow-x:clip] md:pt-[10.5rem]">
      {/* Blok z gradientem kończy się w połowie miniatur */}
      <Slab className="slab-hero" />
      <Rule className="rule-slab top-[90px] md:top-[112px]" />
      <div className="container-site">
        <h1
          className={cn("display mx-auto", !fit && "text-[min(10.6vw,5rem)] md:text-[clamp(4.5rem,6.7vw,6.25rem)]")}
          style={fit ? { fontSize: fitTitle(title, highlight) } : undefined}
        >
          <span className="block"><Word index={0}>{title[0]}</Word></span>{' '}
          <span className="-mt-[0.08em] block">
            {words.map((word, i) => (
              <React.Fragment key={i}><Word index={i + 1}>{word}</Word>{' '}</React.Fragment>
            ))}
            <span className="relative ml-[0.04em] mt-[0.06em] inline-block animate-pop" style={{ animationDelay: `${140 + (words.length + 1) * WORD_DELAY}ms` }}>
              <span className="accent inline-block animate-press rounded-[0.16em] px-[0.17em] pb-[0.1em] pt-[0.03em]" style={{ animationDelay: `${CLICK_AT - 90}ms` }}>
                {highlight}
              </span>
              <Cursor />
            </span>
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-[44ch] animate-fade text-balance text-[17px] leading-relaxed text-paper-dim [animation-delay:360ms] md:mt-7 md:text-[19px]">{desc}</p>

        <div className="mt-7 flex animate-fade justify-center gap-2.5 [animation-delay:440ms] max-sm:[&>a]:flex-1 max-sm:[&>a]:px-3 max-sm:[&>a]:text-[15px] max-[359px]:[&>a]:text-[14px] md:mt-8">
          <a href="#contacto" className="btn-primary group">
            <Roll>{t.hero.btnPrimary}</Roll>
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5 max-[359px]:hidden" />
          </a>
          <a href={secondary.href} className="btn-ghost"><Roll>{secondary.label}</Roll></a>
        </div>
      </div>

      <div className="relative mt-7 md:mt-6">
        <Rule className="rule-slab top-2.5 md:top-5" />
        <ArcStrip items={strip} className="animate-fade [animation-delay:520ms]" />
      </div>
      {/* Miniatury znikają przy brzegach ekranu: leży na nich to samo tło, coraz bardziej przezroczyste ku środkowi */}
      <div aria-hidden="true" className="hero-edges">
        <Backdrop />
        <Slab className="slab-hero" />
        <Rule className="rule-slab top-[calc(100%-var(--arc-w)*0.86+10px)] md:top-[calc(100%-var(--arc-w)*0.86+20px)]" />
      </div>
    </section>
  );
};

export default Hero;
