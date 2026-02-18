import React from 'react';
import Navbar from './components/Navbar';
import BackgroundEffect from './components/BackgroundEffect';

// Sekcje
import Hero from './sections/Hero';
import Portfolio from './sections/Portfolio';
import Pricing from './sections/Pricing'; 
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import Workflow from './sections/Workflow';
// import Brands from './sections/Brands'; <---- na razie zakomentowane, bo jeszcze nie jest gotowe, ale wkrótce będzie! :)

function App() {
  return (
    <div className="min-h-screen relative bg-[#0a0a0f]">
      {/* Tło na samym spodzie */}
      <BackgroundEffect />

      {/* Treść strony */}
      <div className="relative z-10">
        <Navbar />
        <main className="bg-transparent">
          <Hero /> 
          {/*<Brands />  <--- na potem*/}
          <Portfolio />
          <Workflow />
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