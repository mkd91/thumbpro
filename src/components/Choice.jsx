import React from 'react';
import { cn } from './UI';

// Kafelek do zaznaczenia: dzień i pora rozmowy albo pakiet
// Podwójne kliknięcie liczy się jak jedno, bo inaczej zaznaczałoby i od razu odznaczało.
const onClick = (e) => e.detail === 2 && e.target.tagName !== 'INPUT' && e.preventDefault();

const Choice = ({ checked, onChange, label, className, children }) => (
  <label onClick={onClick} className="cursor-pointer select-none">
    <input type="checkbox" checked={checked} onChange={onChange} aria-label={label} className="peer sr-only" />
    <span
      className={cn(
        "flex h-full items-center justify-center rounded-[12px] bg-ink-800 text-center text-paper-dim transition-colors duration-200",
        "hover:bg-ink-700 hover:text-paper peer-checked:solid",
        "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal",
        className
      )}
    >
      {children}
    </span>
  </label>
);

export default Choice;
