import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Proof from './sections/Proof';
import FeedZoom from './sections/FeedZoom';
import Results from './sections/Results';
import Portfolio from './sections/Portfolio';
import About from './sections/About';
import Workflow from './sections/Workflow';
import Pricing from './sections/Pricing';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import { initReveal, initSmoothScroll } from './lib/motion';

function App() {
  useEffect(() => initSmoothScroll(), []);
  useEffect(() => initReveal(), []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Proof />
        <FeedZoom />
        <Results />
        <Portfolio />
        <About />
        <Workflow />
        <Pricing />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
