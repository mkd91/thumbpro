import React, { useEffect, useRef } from 'react';
import { cn } from './UI';
import { visibleNiches } from '../data/data';
import { GAMES, games } from '../data/games';
import { niches } from '../data/niches';
import { useLanguage } from '../context/LanguageContext';
import { pathFor } from '../lib/routes';

const tab = "flex items-center whitespace-nowrap font-medium transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";
// Nisze to wypełnione kafelki, a gry pod nimi zwykłe napisy z podkreśleniem
const LOOK = {
  niche: { tab: "h-11 rounded-[12px] px-4 text-[15px]", on: "solid", off: "bg-ink-800 text-paper-dim hover:bg-ink-700 hover:text-paper" },
  game: { tab: "h-10 border-b-2 px-0.5 text-[15px]", on: "border-signal text-paper", off: "border-transparent text-paper-dim hover:text-paper" },
};
const scroller = "-mx-5 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:overflow-visible md:px-0";
const row = "flex w-max md:w-auto md:flex-wrap md:justify-center";

const Tab = ({ look, on, href, onPick, children }) => {
  const onClick = (e) => {
    if (!onPick || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // otwieranie w nowej karcie
    e.preventDefault();
    onPick();
  };
  return (
    <li>
      <a href={href} onClick={onClick} aria-current={on ? 'true' : undefined} className={cn(tab, LOOK[look].tab, on ? LOOK[look].on : LOOK[look].off)}>
        {children}
      </a>
    </li>
  );
};

// Wybór niszy, a w gamingu jeszcze gry. Każda pozycja to prawdziwy link do osobnej strony;
// na stronie głównej (`onPick`) zmienia tylko miniatury pod spodem.
const TopicTabs = ({ niche, game, onPick, className }) => {
  const { language, t } = useLanguage();
  const ref = useRef(null);
  const current = game ? 'gaming' : niche;
  const pick = (topic) => onPick && (() => onPick(topic));

  // W telefonie zakładki przewijają się w bok: wybrana ma być widoczna
  useEffect(() => {
    ref.current.querySelectorAll('[aria-current]').forEach((tab) => {
      const list = tab.closest('ul').parentElement;
      list.scrollLeft += tab.getBoundingClientRect().left - (list.clientWidth - tab.offsetWidth) / 2;
    });
  }, [current, game]);

  return (
    <nav ref={ref} aria-label={t.nav.work} className={className}>
      <div className={scroller}>
        <ul className={cn(row, "gap-1.5 md:gap-2")}>
          <Tab look="niche" on={!current} href={`${pathFor(language)}#trabajos`} onPick={pick({})}>{t.portfolio.all}</Tab>
          {visibleNiches.map((id) => (
            <Tab key={id} look="niche" on={id === current} href={pathFor(language, { niche: id })} onPick={pick({ niche: id })}>
              {niches[id].name[language]}
            </Tab>
          ))}
        </ul>
      </div>
      {current === 'gaming' && (
        <div className={cn(scroller, "mt-3 animate-fade md:mt-4")}>
          <ul className={cn(row, "gap-6 md:gap-8")}>
            {GAMES.map((id) => (
              <Tab key={id} look="game" on={id === game} href={pathFor(language, { game: id })} onPick={pick({ niche: 'gaming', game: id })}>
                {games[id].name[language]}
              </Tab>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default TopicTabs;
