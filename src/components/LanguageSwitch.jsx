import React from 'react';
import { cn } from './UI';
import { LANGUAGES } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';

// Suwak ES · EN · PL – pomarańczowa "pigułka" przesuwa się pod wybrany język
const LanguageSwitch = ({ className }) => {
  const { language, setLanguage, t } = useLanguage();
  const index = LANGUAGES.findIndex((l) => l.code === language);

  return (
    <div
      role="radiogroup"
      aria-label={t.nav.langName}
      className={cn('relative grid grid-cols-3 rounded-full border border-ink-700 p-0.5', className)}
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0.5 left-0.5 w-[calc((100%-4px)/3)] rounded-full bg-signal transition-transform duration-500 ease-[cubic-bezier(0.2,0.9,0.1,1)]"
        style={{ transform: `translateX(${index * 100}%)` }}
      />
      {LANGUAGES.map((lang) => {
        const active = lang.code === language;
        return (
          <button
            key={lang.code}
            role="radio"
            aria-checked={active}
            lang={lang.code}
            onClick={() => setLanguage(lang.code)}
            className={cn(
              'relative z-10 h-8 min-w-[38px] rounded-full px-2 font-mono text-[11px] font-medium tracking-wider transition-colors duration-300',
              active ? 'text-night' : 'text-paper-dim hover:text-paper'
            )}
          >
            {lang.label}
          </button>
        );
      })}
    </div>
  );
};

export default LanguageSwitch;
