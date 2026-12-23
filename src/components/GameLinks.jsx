import React from 'react';
import { cn } from './UI';
import { galleries } from '../data/data';
import { GAMES, games } from '../data/games';
import { useLanguage } from '../context/LanguageContext';
import { pathFor } from '../lib/routes';

const pill = "flex h-10 items-center gap-2 rounded-full border px-5 text-[14px] whitespace-nowrap transition-colors duration-300";
const active = "border-signal bg-signal font-semibold text-night";
const inactive = "border-ink-700 text-paper-dim hover:border-paper-mute hover:text-paper";

// Wybór gry: każda pozycja to prawdziwy link do strony tej gry
const GameLinks = ({ className }) => {
  const { language, game, t } = useLanguage();

  return (
    <nav aria-label={t.nav.work} className={cn("-mx-5 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0", className)}>
      <ul className="flex w-max gap-2 md:w-auto md:flex-wrap">
        <li>
          {game ? (
            <a href={`${pathFor(language)}#trabajos`} className={cn(pill, inactive)}>{t.portfolio.all}</a>
          ) : (
            <span aria-current="true" className={cn(pill, active)}>{t.portfolio.all}</span>
          )}
        </li>
        {GAMES.map((key) => {
          const current = key === game;
          return (
            <li key={key}>
              <a href={pathFor(language, key)} aria-current={current ? 'page' : undefined} className={cn(pill, current ? active : inactive)}>
                {games[key].name[language]}
                <span className={cn("tabular-nums", current ? "text-night/60" : "text-paper-mute")}>{galleries[key].length}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default GameLinks;
