import React, { useEffect } from 'react';
import Backdrop from './components/Backdrop';
import Navbar from './components/Navbar';
import Footer from './sections/Footer';
import CreatorPage from './pages/CreatorPage';
import HomePage from './pages/HomePage';
import LegalPage from './pages/LegalPage';
import NotFoundPage from './pages/NotFoundPage';
import SimulatorPage from './pages/SimulatorPage';
import TopicPage from './pages/TopicPage';
import { useLanguage } from './context/LanguageContext';
import { initTracking } from './lib/analytics';
import { initReveal, initSmoothAnchors, initSteadyClicks } from './lib/motion';

function App() {
  const { niche, game, creator, simulator, legal, notFound } = useLanguage();

  useEffect(() => initSmoothAnchors(), []);
  useEffect(() => initSteadyClicks(), []);
  useEffect(() => initReveal(), []);
  useEffect(() => initTracking(), []);

  const page = () => {
    if (notFound) return <NotFoundPage />;
    if (creator) return <CreatorPage creator={creator} />;
    if (simulator) return <SimulatorPage />;
    if (legal) return <LegalPage />;
    return niche || game ? <TopicPage niche={niche} game={game} /> : <HomePage />;
  };

  return (
    <>
      <Backdrop />
      <Navbar />
      <main>
        {page()}
      </main>
      <Footer />
    </>
  );
}

export default App;
