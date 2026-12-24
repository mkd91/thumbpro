import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from './UI';
import { LANGUAGES } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { pathFor } from '../lib/routes';

// Wybór języka: mała lista rozwijana, a z `inline` (menu w telefonie) – trzy skróty obok siebie
const LanguageSwitch = ({ inline = false }) => {
  const { language, route, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const items = LANGUAGES.map((lang) => {
    const active = lang.code === language;
    return (
      // Prawdziwy link: Google trafia po nim do pozostałych wersji językowych
      <a
        key={lang.code}
        href={pathFor(lang.code, route)}
        hrefLang={lang.code}
        lang={lang.code}
        aria-label={lang.name}
        aria-current={active ? 'page' : undefined}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // otwieranie w nowej karcie
          e.preventDefault();
          setOpen(false);
          setLanguage(lang.code);
        }}
        className={cn(
          "rounded-full text-[14px] font-medium transition-colors duration-200",
          inline ? "px-3 py-2" : "rounded-xl px-3 py-2.5",
          active ? "bg-signal-soft/[0.16] text-signal-ink" : "text-paper-dim hover:bg-paper/[0.05] hover:text-paper"
        )}
      >
        {inline ? lang.label : lang.name}
      </a>
    );
  });

  if (inline) {
    return <div role="group" aria-label={t.nav.langName} className="-ml-3 flex">{items}</div>;
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-label={t.nav.langName}
        aria-expanded={open}
        className="flex h-9 items-center gap-1 rounded-full pl-3 pr-2 text-[14px] font-medium uppercase text-paper-dim transition-colors duration-300 hover:bg-paper/[0.06] hover:text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
      >
        {language}
        <ChevronDown size={15} className={cn("transition-transform duration-300", open && "rotate-180")} />
      </button>
      <div
        className={cn(
          "absolute right-0 top-full mt-6 flex w-36 origin-top-right flex-col rounded-[20px] bg-ink-900 p-1.5 shadow-card transition duration-200 ease-out",
          open ? "opacity-100" : "invisible -translate-y-1 scale-95 opacity-0"
        )}
      >
        {items}
      </div>
    </div>
  );
};

export default LanguageSwitch;
