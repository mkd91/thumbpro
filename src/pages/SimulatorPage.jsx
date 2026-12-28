import React, { useEffect, useState } from 'react';
import Contact from '../sections/Contact';
import FAQ from '../sections/FAQ';
import { Slab, Rule } from '../components/UI';
import { simulator } from '../data/simulator';
import { useLanguage } from '../context/LanguageContext';

// Symulator miniatur: samo narzędzie, pytania o miniatury i kontakt
const SimulatorPage = () => {
  const { language } = useLanguage();
  const t = simulator[language];
  const [Tool, setTool] = useState(null);

  // Narzędzie jest w osobnym pliku, który pobiera się tylko na tej stronie
  useEffect(() => {
    import('../simulator/Simulator').then((module) => setTool(() => module.default));
  }, []);

  return (
    <>
      <section id="top" className="relative px-2 pb-20 pt-[100px] md:px-3.5 md:pb-28 md:pt-[122px]">
        <Slab className="bottom-auto h-[400px] md:h-[460px]" />
        <Rule className="rule-slab top-[84px] md:top-[104px]" />
        <header className="mx-auto max-w-[900px] px-3 text-center">
          <h1 className="title text-[clamp(1.75rem,3.4vw,2.5rem)]">{t.title}</h1>
          <p className="mx-auto mt-3 text-balance text-[16px] leading-relaxed text-paper-dim md:text-[17px]">{t.desc}</p>
        </header>
        <div className="mx-auto mt-7 min-h-[860px] max-w-[1560px] md:mt-8">{Tool && <Tool />}</div>
      </section>
      <FAQ questions={t.faq} />
      <Contact />
    </>
  );
};

export default SimulatorPage;
