import React from 'react';
import Hero from '../sections/Hero';
import Cases from '../sections/Cases';
import Creators from '../sections/Creators';
import Portfolio from '../sections/Portfolio';
import Pricing from '../sections/Pricing';
import FAQ from '../sections/FAQ';
import Contact from '../sections/Contact';
import { channels, stripFor } from '../data/data';
import { games } from '../data/games';
import { niches } from '../data/niches';
import { useLanguage } from '../context/LanguageContext';

// Strona niszy (np. /miniaturas-gaming) albo gry (np. /miniaturas-valorant): cała galeria, wyniki klientów, cennik i kontakt
const TopicPage = ({ niche, game }) => {
  const { language, t } = useLanguage();
  const page = (game ? games[game] : niches[niche])[language];

  return (
    <>
      <Hero
        fit
        title={page.title}
        highlight={page.highlight}
        desc={page.desc}
        strip={stripFor(game ?? niche)}
        secondary={{ href: '#llamada', label: t.nav.call }}
      />
      {channels.some((c) => c.game === game) && <Cases game={game} />}
      <Portfolio niche={niche} game={game} />
      {niche === 'gaming' && <Creators />}
      <Pricing />
      <FAQ page={page} />
      <Contact />
    </>
  );
};

export default TopicPage;
