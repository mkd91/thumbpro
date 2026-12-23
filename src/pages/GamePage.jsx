import React from 'react';
import Hero from '../sections/Hero';
import Cases from '../sections/Cases';
import Portfolio from '../sections/Portfolio';
import Pricing from '../sections/Pricing';
import FAQ from '../sections/FAQ';
import Contact from '../sections/Contact';
import { channels, galleries } from '../data/data';
import { games } from '../data/games';
import { useLanguage } from '../context/LanguageContext';

// Strona jednej gry (np. /miniaturas-valorant): wyniki klienta, cała galeria, cennik i kontakt
const GamePage = ({ game }) => {
  const { language, t } = useLanguage();
  const page = games[game][language];

  return (
    <>
      <Hero
        compact
        title={page.title}
        highlight={page.highlight}
        desc={page.desc}
        wall={galleries[game].slice(0, 28)}
        secondary={{ href: '#llamada', label: t.nav.call }}
      />
      {channels.some((c) => c.game === game) && <Cases game={game} />}
      <Portfolio game={game} />
      <Pricing />
      <FAQ game={game} />
      <Contact />
    </>
  );
};

export default GamePage;
