import React from 'react';
import { cn } from './UI';
import { LANGUAGES } from '../data/translations';
import { useLanguage } from '../context/LanguageContext';
import { pathFor } from '../lib/routes';

// Suwak ES · EN · PL – pomarańczowa "pigułka" przesuwa się pod wybrany język
const LanguageSwitch = ({ className }) => {
  const { language, game, setLanguage, t } = useLanguage();
  const index = LANGUAGES.findIndex((l) => l.code === language);

  return (
    <div
      role="group"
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
          // Prawdziwy link: Google trafia po nim do pozostałych wersji językowych
          <a
            key={lang.code}
            href={pathFor(lang.code, game)}
            hrefLang={lang.code}
            lang={lang.code}
            aria-label={lang.name}
            aria-current={active ? 'page' : undefined}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // otwieranie w nowej karcie
              e.preventDefault();
              setLanguage(lang.code);
            }}
            className={cn(
              'relative z-10 grid h-8 min-w-[38px] place-items-center rounded-full px-2 text-xs font-semibold transition-colors duration-300',
              active ? 'text-night' : 'text-paper-dim hover:text-paper'
            )}
          >
            {lang.label}
          </a>
        );
      })}
    </div>
  );
};

export default LanguageSwitch;
