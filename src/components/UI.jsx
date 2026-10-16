import React from 'react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { Marked, Note, Scribble } from "./Hand";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// Wrapper sekcji z górną linią
export const Section = ({ children, id, className }) => (
  <section id={id} className={cn("py-20 md:py-32", className)}>
    {children}
  </section>
);

// Nagłówek sekcji: etykieta + tytuł, opcjonalny opis po prawej
// `note` – odręczny dopisek obok tytułu; *słowo* w tytule dostaje odręczne podkreślenie
export const SectionHeader = ({ eyebrow, title, desc, note, className }) => (
  <div className={cn("mb-12 md:mb-16 grid gap-6 md:grid-cols-12 md:items-end", className)}>
    <div className={desc ? "md:col-span-7" : "md:col-span-11"}>
      <p data-reveal className="eyebrow mb-5">{eyebrow}</p>
      <h2 data-reveal style={{ '--d': '80ms' }} className="display text-[clamp(2.5rem,6vw,5rem)]">
        <span className="relative inline-block">
          <Marked text={title} />
          {note && (
            <span className="absolute left-full top-[-0.2em] ml-3 hidden w-max -rotate-6 sm:flex items-start gap-1 tracking-normal">
              <Scribble shape="curl" className="mt-4 h-10 w-10 rotate-90" />
              <Note>{note}</Note>
            </span>
          )}
        </span>
      </h2>
    </div>
    {desc && (
      <div data-reveal style={{ '--d': '160ms' }} className="md:col-span-4 md:col-start-9 text-paper-dim text-base md:text-lg leading-relaxed">
        {desc}
      </div>
    )}
  </div>
);

// Karta z poświatą podążającą za kursorem i podświetloną krawędzią
const spotMask = 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)';

export const SpotlightCard = ({ as = 'div', className, glow = 'rgba(255,91,31,0.13)', children, ...props }) => {
  const Tag = as;
  const onPointerMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
  };

  return (
    <Tag onPointerMove={onPointerMove} className={cn("group/spot relative isolate", className)} {...props}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{ background: `radial-gradient(520px circle at var(--x, 50%) var(--y, 0%), ${glow}, transparent 60%)` }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] p-px opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{
          background: 'radial-gradient(260px circle at var(--x, 50%) var(--y, 0%), rgba(255,91,31,0.95), transparent 70%)',
          WebkitMask: spotMask,
          WebkitMaskComposite: 'xor',
          mask: spotMask,
          maskComposite: 'exclude',
        }}
      />
      {children}
    </Tag>
  );
};

// Ikony marek (lucide nie ma już logotypów)
export const SocialIcon = ({ type, size = 18 }) => {
  const paths = {
    youtube: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z",
    twitch: "M11.6 11.6V6.9h-1.9v4.7h1.9Zm5.1-4.7h-1.9v4.7h1.9V6.9ZM5.1 1.7 1.7 5.1v13.4h4.7v3.4l3.4-3.4h2.9l6.2-6.3V1.7H5.1Zm12.8 9.6-2.8 2.9h-2.9L9.8 16.6v-2.4H6.4V3.4h11.5v7.9Z",
    x: "M18.9 1.2h3.7l-8 9.2L24 22.8h-7.4l-5.8-7.6-6.6 7.6H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9Zm-1.3 19.4h2L6.5 3.2H4.3l13.3 17.4Z",
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={paths[type]} />
    </svg>
  );
};
