import React from 'react';
import { cn } from './UI';
import { galleries } from '../data/data';
import { GAMES, games } from '../data/games';
import { useLanguage } from '../context/LanguageContext';
import { pathFor } from '../lib/routes';

const pill = "flex h-10 items-center gap-2 whitespace-nowrap rounded-full px-5 text-[14px] font-medium transition duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";
const active = "bg-signal text-night";
const inactive = "bg-ink-900 text-paper-dim shadow-soft hover:-translate-y-0.5 hover:text-paper";

// Wybór gry: każda pozycja to prawdziwy link do strony tej gry
const GameLinks = ({ className }) => {
  const { language, game, t } = useLanguage();

  return (
    <nav aria-label={t.nav.work} className={cn("-mx-5 overflow-x-auto px-5 py-2 [scrollbar-width:none] md:mx-0 md:overflow-visible md:px-0", className)}>
      <ul className="flex w-max gap-2 md:w-auto md:flex-wrap md:justify-center">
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
