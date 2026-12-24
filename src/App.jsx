import React, { useEffect } from 'react';
import Backdrop from './components/Backdrop';
import Navbar from './components/Navbar';
import Footer from './sections/Footer';
import CreatorPage from './pages/CreatorPage';
import GamePage from './pages/GamePage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import SimulatorPage from './pages/SimulatorPage';
import { useLanguage } from './context/LanguageContext';
import { initFrames, initReveal, initSmoothAnchors } from './lib/motion';

function App() {
  const { game, creator, simulator, notFound } = useLanguage();

  useEffect(() => initSmoothAnchors(), []);
  useEffect(() => initReveal(), []);
  useEffect(() => initFrames(), []);

  const page = () => {
    if (notFound) return <NotFoundPage />;
    if (creator) return <CreatorPage creator={creator} />;
    if (simulator) return <SimulatorPage />;
    return game ? <GamePage game={game} /> : <HomePage />;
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
