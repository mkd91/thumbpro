import React, { useEffect } from 'react';
import Backdrop from './components/Backdrop';
import Navbar from './components/Navbar';
import Footer from './sections/Footer';
import CreatorPage from './pages/CreatorPage';
import GamePage from './pages/GamePage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import { useLanguage } from './context/LanguageContext';
import { initReveal, initSmoothScroll } from './lib/motion';

function App() {
  const { game, creator, notFound } = useLanguage();

  useEffect(() => initSmoothScroll(), []);
  useEffect(() => initReveal(), []);

  const page = () => {
    if (notFound) return <NotFoundPage />;
    if (creator) return <CreatorPage creator={creator} />;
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
