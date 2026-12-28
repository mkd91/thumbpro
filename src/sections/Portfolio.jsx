import React, { useState } from 'react';
import Gallery from '../components/Gallery';
import TopicTabs from '../components/TopicTabs';
import { Section, SectionTitle } from '../components/UI';
import { PREVIEW_SLOTS, galleries, homeSelection, stats } from '../data/data';
import { useLanguage } from '../context/LanguageContext';

const { value: made } = stats.find(({ key }) => key === 'thumbnails');

// Strona główna: wybór ze wszystkich nisz, a zakładki zmieniają go na miejscu.
// Strona niszy albo gry: jej galeria, bez tytułu (jest już w nagłówku strony).
const Portfolio = ({ niche, game }) => {
  const { language, t } = useLanguage();
  const [picked, setPicked] = useState(null); // null – nikt jeszcze nie wybierał
  const isPage = Boolean(niche || game);

  const topic = isPage ? { niche, game } : (picked ?? {});
  const key = topic.game ?? topic.niche;

  return (
    <Section id="trabajos">
      <div className="container-site">
        {isPage ? (
          <h2 className="sr-only">{t.nav.work}</h2>
        ) : (
          <SectionTitle className="mb-7 max-w-[24ch] md:mb-9">{t.portfolio.title(made[language].replace('+', ''))}</SectionTitle>
        )}
        <TopicTabs {...topic} onPick={isPage ? undefined : setPicked} className="mb-7 md:mb-9" />
        <Gallery key={key ?? 'all'} items={key ? galleries[key] : homeSelection} swapped={picked !== null} slots={topic.niche && !topic.game ? PREVIEW_SLOTS : 0} />
      </div>
    </Section>
  );
};

export default Portfolio;
