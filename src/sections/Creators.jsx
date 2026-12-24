import React from 'react';
import Folder from '../components/Folder';
import { Section, SectionTitle } from '../components/UI';
import { creators, stats } from '../data/data';
import { useLanguage } from '../context/LanguageContext';

const { value: thumbnails } = stats.find(({ key }) => key === 'thumbnails');

// Strona główna: teczka każdego twórcy
const Creators = () => {
  const { language, t } = useLanguage();

  return (
    <Section id="casos">
      <div className="container-site">
        <SectionTitle className="mb-0 max-w-[22ch] md:mb-0">{t.creators.title(thumbnails[language].replace('+', ''))}</SectionTitle>
        {/* Miejsce nad teczkami jest na miniatury, które z nich wyjeżdżają */}
        <ul className="grid gap-28 pt-36 [--k:0.94] max-[359px]:[--k:0.82] sm:[--k:1] md:grid-cols-2 md:gap-x-4 md:gap-y-32 lg:grid-cols-4 lg:gap-3 lg:pt-36 lg:[--k:0.68] xl:pt-40 xl:[--k:0.8]">
          {creators.map((creator, i) => (
            <li key={creator.id} className="flex justify-center">
              <Folder creator={creator} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default Creators;
