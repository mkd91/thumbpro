import React, { useEffect } from 'react';
import Backdrop from './components/Backdrop';
import Navbar from './components/Navbar';
import Footer from './sections/Footer';
import GamePage from './pages/GamePage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import { useLanguage } from './context/LanguageContext';
import { initReveal, initSmoothScroll } from './lib/motion';

function App() {
  const { game, notFound } = useLanguage();

  useEffect(() => initSmoothScroll(), []);
  useEffect(() => initReveal(), []);

  return (
    <>
      <Backdrop />
      <Navbar />
      <main>
        {notFound ? <NotFoundPage /> : game ? <GamePage game={game} /> : <HomePage />}
      </main>
      <Footer />
    </>
  );
}

export default App;
