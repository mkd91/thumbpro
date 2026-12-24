import React from 'react';
import Folder from '../components/Folder';
import { Section, SectionTitle } from '../components/UI';
import { creators, stats } from '../data/data';
import { useLanguage } from '../context/LanguageContext';

const { value: thumbnails } = stats.find(({ key }) => key === 'thumbnails');

// Strona główna: teczka każdego twórcy, każda na swoim jasnym polu
const Creators = () => {
  const { language, t } = useLanguage();

  return (
    <Section id="casos">
      <div className="container-site">
        <SectionTitle className="max-w-[22ch]">{t.creators.title(thumbnails[language].replace('+', ''))}</SectionTitle>
        <ul className="grid gap-4 [--k:0.84] max-[359px]:[--k:0.72] sm:[--k:1.1] md:grid-cols-2 md:gap-5 md:[--k:0.84] lg:[--k:1.08] xl:[--k:1.2]">
          {creators.map((creator, i) => (
            // Miejsce nad teczką jest na wachlarz, który z niej wyjeżdża
            <li key={creator.id} className="flex justify-center rounded-[26px] bg-[radial-gradient(70%_60%_at_50%_40%,var(--field-a),var(--field-b))] pb-12 pt-24 md:rounded-[32px] lg:pb-16 lg:pt-28">
              <Folder creator={creator} index={i} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default Creators;
