import React from 'react';
import Gallery from '../components/Gallery';
import GameLinks from '../components/GameLinks';
import { Section, SectionTitle } from '../components/UI';
import { galleries, homeSelection } from '../data/data';
import { games } from '../data/games';
import { useLanguage } from '../context/LanguageContext';

// Strona główna: wybór z wszystkich gier. Strona gry: cała jej galeria.
const Portfolio = ({ game }) => {
  const { language, t } = useLanguage();
  const items = game ? galleries[game] : homeSelection;

  return (
    <Section id="trabajos">
      <div className="container-site">
        <SectionTitle className="mb-7 md:mb-8">{game ? games[game][language].gallery(items.length) : t.portfolio.title}</SectionTitle>
        <GameLinks className="mb-8 md:mb-12" />
        <Gallery items={items} />
      </div>
    </Section>
  );
};

export default Portfolio;
