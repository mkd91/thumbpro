import React, { useEffect, useRef } from 'react';
import { cn } from './UI';
import { visibleNiches } from '../data/data';
import { GAMES, games } from '../data/games';
import { niches } from '../data/niches';
import { useLanguage } from '../context/LanguageContext';
import { pathFor } from '../lib/routes';

const pill = "flex h-10 items-center whitespace-nowrap rounded-full px-5 text-[14px] font-medium transition duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";
const active = "gloss";
const inactive = "bg-ink-900 text-paper-dim shadow-soft hover:-translate-y-0.5 hover:text-paper";
const row = "flex w-max gap-2 md:w-auto md:flex-wrap md:justify-center";

const Tab = ({ on, href, onPick, children }) => {
  const onClick = (e) => {
    if (!onPick || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // otwieranie w nowej karcie
    e.preventDefault();
    onPick();
  };
  return (
    <li>
      <a href={href} onClick={onClick} aria-current={on ? 'true' : undefined} className={cn(pill, on ? active : inactive)}>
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
    <nav ref={ref} aria-label={t.nav.work} className={cn("space-y-1", className)}>
      <div className="-mx-5 overflow-x-auto px-5 py-2 [scrollbar-width:none] md:mx-0 md:overflow-visible md:px-0">
        <ul className={row}>
          <Tab on={!current} href={`${pathFor(language)}#trabajos`} onPick={pick({})}>{t.portfolio.all}</Tab>
          {visibleNiches.map((id) => (
            <Tab key={id} on={id === current} href={pathFor(language, { niche: id })} onPick={pick({ niche: id })}>
              {niches[id].name[language]}
            </Tab>
          ))}
        </ul>
      </div>
      {current === 'gaming' && (
        <div className="-mx-5 animate-fade overflow-x-auto px-5 py-2 [scrollbar-width:none] md:mx-0 md:overflow-visible md:px-0">
          <ul className={row}>
            {GAMES.map((id) => (
              <Tab key={id} on={id === game} href={pathFor(language, { game: id })} onPick={pick({ niche: 'gaming', game: id })}>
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
