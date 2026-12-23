import React from 'react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const Section = ({ children, id, className }) => (
  <section id={id} className={cn("relative py-20 md:py-28", className)}>
    {children}
  </section>
);

// Tekst pocięty na słowa, które wchodzą jedno po drugim (rodzic musi mieć data-reveal="words").
// Twarde spacje ("4 M") nie rozdzielają słów.
export const Words = ({ text }) =>
  text.split(' ').map((word, i) => (
    <React.Fragment key={i}>
      {i > 0 && ' '}
      <span className="word" style={{ '--i': i }}>{word}</span>
    </React.Fragment>
  ));

export const SectionTitle = ({ children, className }) => (
  <h2 data-reveal="words" className={cn("title mx-auto mb-10 max-w-[20ch] text-center text-[clamp(2rem,4.2vw,3.25rem)] md:mb-14", className)}>
    <Words text={children} />
  </h2>
);

// Liczba wyświetleń w pomarańczowej pigułce. `solid` – mocniejsza wersja na sumę kanału.
export const ViewsPill = ({ solid, className, children }) => (
  <span
    className={cn(
      "inline-flex shrink-0 items-center whitespace-nowrap rounded-full font-semibold tabular-nums",
      solid ? "h-9 bg-signal px-4 text-[14px] text-night md:h-10 md:text-[15px]" : "h-8 bg-signal/[0.12] px-3 text-[13px] text-signal-ink dark:bg-signal/[0.16]",
      className
    )}
  >
    {children}
  </span>
);

