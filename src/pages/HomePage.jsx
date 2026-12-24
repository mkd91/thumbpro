import React from 'react';
import Hero from '../sections/Hero';
import Proof from '../sections/Proof';
import FeedZoom from '../sections/FeedZoom';
import Creators from '../sections/Creators';
import BeforeAfter from '../sections/BeforeAfter';
import Portfolio from '../sections/Portfolio';
import SimulatorTeaser from '../sections/SimulatorTeaser';
import About from '../sections/About';
import Workflow from '../sections/Workflow';
import Pricing from '../sections/Pricing';
import Testimonials from '../sections/Testimonials';
import FAQ from '../sections/FAQ';
import Contact from '../sections/Contact';
import { homeWall } from '../data/data';
import { useLanguage } from '../context/LanguageContext';

const HomePage = () => {
  const { t } = useLanguage();

  return (
    <>
      <Hero
        title={t.hero.title}
        highlight={t.hero.highlight}
        desc={t.hero.desc}
        strip={homeWall}
        secondary={{ href: '#trabajos', label: t.hero.btnSecondary }}
      />
      <Proof />
      <FeedZoom />
      <Creators />
      <BeforeAfter />
      <Portfolio />
      <SimulatorTeaser />
      <About />
      <Testimonials />
      <Workflow />
      <Pricing />
      <FAQ />
      <Contact />
    </>
  );
};

export default HomePage;
