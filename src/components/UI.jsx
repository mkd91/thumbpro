import React from 'react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Pozioma linia z krzyżykami tam, gdzie przecina pionowe linie strony (Backdrop) albo bloku Dawn (`rule-dawn`)
export const Rule = ({ className }) => (
  <span aria-hidden="true" className={cn("rule", className)}><i /><i /></span>
);

// Blok z pionowym gradientem, od prawie białego do jasnego pomarańczu: nagłówek strony i kontakt.
// Leży pod treścią. Rodzic ma `position: relative`, ale bez własnej warstwy (z-index, transform).
export const Dawn = ({ className }) => <span aria-hidden="true" className={cn("dawn", className)} />;

export const Section = ({ children, id, rule = true, className }) => (
  <section id={id} className={cn("frame relative py-20 md:py-28", className)}>
    {rule && <Rule />}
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
  <h2 data-reveal="words" className={cn("title mx-auto mb-10 max-w-[20ch] text-center text-[clamp(2rem,4.2vw,3.25rem)] md:mb-14", className)}>
    <Words text={children} />
  </h2>
);

// Napis na przycisku, który po najechaniu przewija się w górę
export const Roll = ({ children }) => (
  <span className="roll" data-text={children}>
    <span>{children}</span>
  </span>
);

// Liczba wyświetleń w pomarańczowej pigułce. `live` – większa, z pulsującą kropką:
// suma kanału, na bieżąco z YouTube. `raised` – na białym tle, gdy leży poza kartą.
export const ViewsPill = ({ live, raised, className, children }) => (
  <span
    className={cn(
      "inline-flex shrink-0 items-center whitespace-nowrap rounded-full font-bold tabular-nums tracking-[-0.01em] text-signal-ink",
      raised ? "bg-ink-900 shadow-soft" : "bg-signal-soft/[0.16] dark:bg-signal-soft/[0.18]",
      live ? "h-10 gap-2.5 px-4 text-[15px] md:h-11 md:px-[18px] md:text-[16px]" : "h-8 px-3.5 text-[14px] max-[399px]:px-2.5 max-[399px]:text-[13px]",
      className
    )}
  >
    {live && (
      <span aria-hidden="true" className="relative h-2 w-2 rounded-full bg-signal">
        <span className="absolute inset-0 animate-ping rounded-full bg-signal [animation-duration:2.2s]" />
      </span>
    )}
    <span>{children}</span>
  </span>
);

