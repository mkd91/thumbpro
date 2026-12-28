import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { cn } from './UI';
import { visibleNiches } from '../data/data';
import { GAMES, games } from '../data/games';
import { niches } from '../data/niches';
import { useLanguage } from '../context/LanguageContext';
import { opensNewTab } from '../lib/motion';
import { pathFor } from '../lib/routes';

const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";
// Nisze leżą w jednej białej pigułce, w której przesuwa się ciemne zaznaczenie. Gry pod nimi to zwykłe napisy z podkreśleniem.
const LOOK = {
  niche: (on) => cn("h-10 rounded-full px-4 text-[15px] md:px-[18px]", !on && "text-paper-dim hover:text-paper"),
  game: (on) => cn("h-10 border-b-2 px-0.5 text-[15px]", on ? "border-signal text-paper" : "border-transparent text-paper-dim hover:text-paper"),
};

const Tab = ({ look, on, href, onPick, children }) => {
  const onClick = (e) => {
    if (!onPick || opensNewTab(e)) return;
    e.preventDefault();
    onPick();
  };
  return (
    <li>
      <a href={href} onClick={onClick} aria-current={on ? 'true' : undefined} className={cn("relative flex items-center whitespace-nowrap font-medium transition-colors duration-300", focus, LOOK[look](on))}>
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
  const markRef = useRef(null);
  const current = game ? 'gaming' : niche;
  const pick = (topic) => onPick && (() => onPick(topic));

  // Zaznaczenie jedzie pod wybraną niszę
  useIsomorphicLayoutEffect(() => {
    const mark = markRef.current;
    const list = mark.parentElement;
    const place = () => {
      const tab = list.querySelector('[aria-current]');
      mark.style.width = `${tab.offsetWidth}px`;
      mark.style.transform = `translateX(${tab.parentElement.offsetLeft}px)`;
    };
    place();
    const frame = requestAnimationFrame(() => (list.dataset.ready = '')); // za pierwszym razem stoi od razu na miejscu
    const observer = new ResizeObserver(place); // napisy zmieniają szerokość, gdy wczyta się czcionka
    observer.observe(list);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [current, language]);

  // W telefonie zakładki przewijają się w bok: wybrana ma być widoczna
  useEffect(() => {
    ref.current.querySelectorAll('[aria-current]').forEach((tab) => {
      const list = tab.closest('ul').parentElement;
      list.scrollLeft += tab.getBoundingClientRect().left - list.getBoundingClientRect().left - (list.clientWidth - tab.offsetWidth) / 2;
    });
  }, [current, game]);

  return (
    <nav ref={ref} data-reveal style={{ '--dy': '22px', '--wait': '120ms' }} aria-label={t.nav.work} className={className}>
      <div className="segment mx-auto w-fit max-w-full overflow-x-auto rounded-full shadow-float [scrollbar-width:none]">
        <ul className="relative flex w-max p-[5px]">
          <li ref={markRef} aria-hidden="true" className="segment-mark" />
          <Tab look="niche" on={!current} href={`${pathFor(language)}#trabajos`} onPick={pick({})}>{t.portfolio.all}</Tab>
          {visibleNiches.map((id) => (
            <Tab key={id} look="niche" on={id === current} href={pathFor(language, { niche: id })} onPick={pick({ niche: id })}>
              {niches[id].name[language]}
            </Tab>
          ))}
        </ul>
      </div>
      {current === 'gaming' && (
        <div className="-mx-5 mt-3 animate-fade overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:mt-4 md:overflow-visible md:px-0">
          <ul className="flex w-max gap-6 md:w-auto md:flex-wrap md:justify-center md:gap-8">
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
