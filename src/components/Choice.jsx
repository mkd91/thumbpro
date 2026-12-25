import React from 'react';
import { cn } from './UI';

// Kafelek do zaznaczenia: dzień i pora rozmowy albo pakiet
const Choice = ({ checked, onChange, label, className, children }) => (
  <label className="cursor-pointer">
    <input type="checkbox" checked={checked} onChange={onChange} aria-label={label} className="peer sr-only" />
    <span
      className={cn(
        "flex h-full items-center justify-center rounded-[14px] bg-ink-800 text-center text-paper-dim transition duration-300 ease-out",
        "hover:text-paper peer-checked:gloss",
        "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal",
        className
      )}
    >
      {children}
    </span>
  </label>
);

export default Choice;
