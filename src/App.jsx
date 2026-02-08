import React from 'react';
import Navbar from './components/Navbar';
import BackgroundEffect from './components/BackgroundEffect';

// Sekcje
import Hero from './sections/Hero';
// import Metrics from './sections/Metrics'; <--- USUNIĘTE (Już niepotrzebne)
import Portfolio from './sections/Portfolio';
import Pricing from './sections/Pricing'; 
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen relative bg-[#0a0a0f]">
      {/* Tło na samym spodzie */}
      <BackgroundEffect />

      {/* Treść strony */}
      <div className="relative z-10">
        <Navbar />
        <main className="bg-transparent">
          <Hero /> {/* Teraz Hero zawiera już te ładne statystyki */}
          
          {/* <Metrics /> <--- USUNIĘTE: To powodowało dublowanie */}
          
          <Portfolio />
          <Pricing />
          <Testimonials />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;