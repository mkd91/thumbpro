import React from 'react';
import Gallery from '../components/Gallery';
import GameLinks from '../components/GameLinks';
import { Section, SectionTitle } from '../components/UI';
import { galleries, homeSelection } from '../data/data';
import { useLanguage } from '../context/LanguageContext';

// Strona główna: wybór z wszystkich gier. Strona gry: cała jej galeria, bez tytułu (nazwa gry jest już w nagłówku strony).
const Portfolio = ({ game }) => {
  const { t } = useLanguage();
  const items = game ? galleries[game] : homeSelection;

  return (
    <Section id="trabajos">
      <div className="container-site">
        {game ? <h2 className="sr-only">{t.portfolio.title}</h2> : <SectionTitle className="mb-7 md:mb-8">{t.portfolio.title}</SectionTitle>}
        <GameLinks className="mb-8 md:mb-12" />
        <Gallery items={items} />
      </div>
    </Section>
  );
};

export default Portfolio;
