import React from 'react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Pozioma linia z krzyżykami tam, gdzie przecina pionowe linie strony (Backdrop) albo bloku Slab (`rule-slab`).
// `drawn` – rysuje się od środka, gdy wjedzie na ekran.
export const Rule = ({ drawn, className }) => (
  <span aria-hidden="true" {...(drawn && { 'data-reveal': 'line' })} className={cn("rule", className)}><i /><i /></span>
);

// Blok z gradientem i zaokrąglonymi rogami: nagłówek strony i kontakt.
// Leży pod treścią. Rodzic ma `position: relative`, ale bez własnej warstwy (z-index, transform).
export const Slab = ({ className, children }) => <span aria-hidden="true" className={cn("slab", className)}>{children}</span>;

export const Section = ({ children, id, rule = true, className }) => (
  <section id={id} className={cn("frame relative py-20 md:py-28", className)}>
    {rule && <Rule drawn />}
    {children}
  </section>
);

// Tekst pocięty na słowa, które wchodzą jedno po drugim (rodzic musi mieć data-reveal="words").
// Twarde spacje ("4 M") nie rozdzielają słów, a \n zaczyna nową linię.
export const Words = ({ text }) =>
  text.split(/([ \n])/).map((part, i) => {
    if (part === ' ') return ' ';
    if (part === '\n') return <br key={i} />;
    return <span key={i} className="word" style={{ '--i': i / 2 }}>{part}</span>;
  });

export const SectionTitle = ({ children, className }) => (
  <h2 data-reveal="words" className={cn("title mx-auto mb-9 max-w-[20ch] text-center text-[clamp(1.75rem,3.6vw,2.75rem)] md:mb-12", className)}>
    <Words text={children} />
  </h2>
);

// Napis na przycisku, który po najechaniu przewija się w górę
export const Roll = ({ children }) => (
  <span className="roll" data-text={children}>
    <span>{children}</span>
  </span>
);

// Liczba wyświetleń w pigułce w kolorze akcentu. `large` – większa, pod wyróżnioną miniaturą w feedzie.
export const ViewsPill = ({ large, className, children }) => (
  <span
    className={cn(
      "tint inline-flex shrink-0 items-center whitespace-nowrap tabular-nums tracking-[-0.01em]",
      large ? "h-10 px-4 text-[15px] md:text-[16px]" : "h-8 px-3 text-[14px] max-[399px]:px-2.5 max-[399px]:text-[13px]",
      className
    )}
  >
    <span>{children}</span>
  </span>
);

