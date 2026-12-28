import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import Gallery from '../components/Gallery';
import TopicTabs from '../components/TopicTabs';
import { Roll, Section, SectionTitle } from '../components/UI';
import { PREVIEW_SLOTS, galleries, homeSelection, stats } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { pathFor } from '../lib/routes';

const ON_HOME = 12; // tyle miniatur pokazuje strona główna w każdej zakładce
const { value: made } = stats.find(({ key }) => key === 'thumbnails');

// Strona główna: wybór ze wszystkich nisz, a zakładki zmieniają go na miejscu.
// Strona niszy albo gry: cała jej galeria, bez tytułu (jest już w nagłówku strony).
const Portfolio = ({ niche, game }) => {
  const { language, t } = useLanguage();
  const [picked, setPicked] = useState(null); // null – nikt jeszcze nie wybierał
  const isPage = Boolean(niche || game);

  const topic = isPage ? { niche, game } : (picked ?? {});
  const key = topic.game ?? topic.niche;
  const all = key ? galleries[key] : homeSelection;
  const items = isPage ? all : all.slice(0, ON_HOME);

  return (
    <Section id="trabajos">
      <div className="container-site">
        {isPage ? (
          <h2 className="sr-only">{t.nav.work}</h2>
        ) : (
          <SectionTitle className="mb-7 max-w-[22ch] md:mb-8">{t.portfolio.title(made[language].replace('+', ''))}</SectionTitle>
        )}
        <TopicTabs {...topic} onPick={isPage ? undefined : setPicked} className="mb-7 md:mb-10" />
        <Gallery key={key ?? 'all'} items={items} swapped={picked !== null} slots={topic.niche && !topic.game ? PREVIEW_SLOTS : 0} />
        {all.length > items.length && (
          <div className="mt-10 flex animate-fade justify-center md:mt-12">
            <a href={pathFor(language, topic.game ? { game: topic.game } : topic)} className="btn-ghost group">
              <Roll>{t.portfolio.showAll}</Roll>
              <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>
        )}
      </div>
    </Section>
  );
};

export default Portfolio;
