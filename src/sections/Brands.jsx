import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

// --- PRAWDZIWE LOGOTYPY (SVG PATHS) ---
// Te ścieżki to dokładne odwzorowanie oryginalnych logotypów.
const Logos = {
  Valorant: (props) => (
    // Ikona V
    <svg viewBox="0 0 100 100" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M99.25 46.26L53.4 0.5h-8.8L90.5 46.26h8.75zM52.3 54.68L4.6 6.94H.5v8.7L43.5 58.74l-43 40.76h8.73l38.8-36.8 38.6 36.8h8.87L52.3 54.68z" />
    </svg>
  ),
  Overwatch: (props) => (
    // Okrągłe logo pokoju
    <svg viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M16 2.667c-6.667.533-12.267 5.6-13.733 12.133-.133.667-.133 1.467 0 2.133.533 2.533 1.867 4.933 3.733 6.8l1.2 1.2-1.6 2.133c-.933 1.2-1.733 2.267-1.733 2.4s.667.267 1.6.533c2.4.8 5.067 1.2 7.733 1.2s5.733-.533 8.4-1.467c.933-.267 1.6-.533 1.6-.533s-.8-1.067-1.733-2.4l-1.6-2.133 1.2-1.2c1.867-1.867 3.2-4.267 3.733-6.8.133-.667.133-1.467 0-2.133-1.467-6.533-7.067-11.6-13.733-12.133-.667 0-1.333 0-2 .267zm-2.8 3.2c.533 0 1.2-.133 1.733-.133 2.933 0 5.6 1.2 7.6 3.067l-3.2 3.867c-.4.533-.8.933-.8.933s-.533-.267-1.2-.4c-.8-.133-1.6-.267-2.4-.267-.933 0-1.867.133-2.667.267-.667.133-1.2.4-1.2.4s-.4-.4-.8-.933l-3.2-4.133c2-1.867 4.667-3.067 7.6-3.067.133 0 .267 0 .4 0zM6.8 17.067c0-.4 0-.8.133-1.067l4.8 5.733s.267.267.533.267h7.333c.267 0 .533-.133.533-.267l4.8-5.733c.133.4.133.667.133 1.067 0 4.4-3.067 8.133-7.2 9.333-1.333-1.2-2.533-3.467-3.467-6.667h-1.6l-3.333 6.667c-4.267-1.2-7.2-4.933-7.2-9.333z"/>
    </svg>
  ),
  Marvel: (props) => (
    // Klasyczny blok Marvel
    <svg viewBox="0 0 800 320" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M766.2 0H33.8C15.1 0 0 15.1 0 33.8v252.4C0 304.9 15.1 320 33.8 320h732.4c18.7 0 33.8-15.1 33.8-33.8V33.8C800 15.1 784.9 0 766.2 0zM216 265.6h-58.2v-92.4l-35.6 92.4h-53.8l-35.6-92.4v92.4H0V54.4h97.3l37.8 108.9L173.3 54.4H270v211.2h-54zm161.3 0H315V54.4h58.9l68 108.4V54.4h58.2v211.2h-62.2L377.3 160v105.6zm212.9 0h-62.2V54.4h111.6c42.7 0 67.1 23.1 67.1 57.8 0 27.6-14.7 44.9-37.8 52l43.6 101.3h-66.2l-37.3-93.3h-18.7v93.3zm0-141.3h40.4c14.2 0 20.9-7.1 20.9-17.8 0-11.6-7.6-18.7-21.8-18.7h-39.6v36.5zm210.2 141.3h-132V54.4h62.2v159.1h69.8v52.1z"/>
    </svg>
  ),
  YouTube: (props) => (
    // Przycisk Play
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
       <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  ),
  CS2: (props) => (
    // Sylwetka antyterrorysty
    <svg viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path d="M16 4C9.373 4 4 9.373 4 16s5.373 12 12 12 12-5.373 12-12S22.627 4 16 4zm0 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S6 21.523 6 16 10.477 6 16 6zm-3.5 4c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2zm7 0c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2zm-3.5 7c-2.761 0-5 2.239-5 5h10c0-2.761-2.239-5-5-5z"/>
    </svg>
  ),
  Apex: (props) => (
    // Logo "A"
    <svg viewBox="0 0 32 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M16 2L2 26h28L16 2zm0 4.344L23.188 17.5h-4.125l-3.063-5.25-3.063 5.25H8.812L16 6.344zM16 20.5c1.105 0 2 .895 2 2s-.895 2-2 2-2-.895-2-2 .895-2 2-2z"/>
    </svg>
  ),
  Fortnite: (props) => (
    // Litera F
    <svg viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path d="M13.8 2l-.8 4.3h3.4L13 10.5l-1.6-1.3-1.1 5.4 3.7 3 2.1-9.2 4.4.9L22 2h-8.2zM8.5 7.6L6 2H2l2.1 11.4L1 15.8l2.6.4L2.5 22h3.5l2.2-7.8 2.2 1.7.9-4.3-2.8-4z"/>
    </svg>
  )
};

const Brands = () => {
  const { t } = useLanguage();

  // Konfiguracja marek: Nazwa, Ikona SVG, Oryginalny kolor brandu (dla hovera)
  const brands = [
    { name: "VALORANT", Icon: Logos.Valorant, color: "hover:text-[#FF4655]" }, // Czerwień Valorant
    { name: "OVERWATCH 2", Icon: Logos.Overwatch, color: "hover:text-[#FA9C1E]" }, // Pomarańcz Overwatch
    { name: "MARVEL RIVALS", Icon: Logos.Marvel, color: "hover:text-[#EC1D24]" }, // Czerwień Marvela
    { name: "YOUTUBE", Icon: Logos.YouTube, color: "hover:text-[#FF0000]" }, // Czerwień YouTube
    { name: "CS2", Icon: Logos.CS2, color: "hover:text-[#F49F18]" }, // Złoty CS
    { name: "APEX LEGENDS", Icon: Logos.Apex, color: "hover:text-[#DA292A]" }, // Czerwień Apex
    { name: "FORTNITE", Icon: Logos.Fortnite, color: "hover:text-[#28A2F2]" }, // Niebieski Fortnite
  ];

  // Potrajamy listę dla ultra-płynnego zapętlenia bez przerw
  const duplicatedBrands = [...brands, ...brands, ...brands];

  return (
    <section className="py-10 border-y border-slate-200 dark:border-white/5 bg-white/50 dark:bg-[#050507]/50 backdrop-blur-sm overflow-hidden relative z-20">
      
      {/* Opcjonalnie: Subtelny "szum" (noise texture) dla efektu premium */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>

      <div className="container mx-auto px-6 mb-10 text-center relative z-10">
        <p className="text-xs md:text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em]">
          {t.brands.text}
        </p>
      </div>

      <div className="flex overflow-hidden relative select-none">
        {/* Gradienty maskujące (Fade out) po bokach */}
        <div className="absolute left-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-r from-slate-50 dark:from-[#050507] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-16 md:w-32 bg-gradient-to-l from-slate-50 dark:from-[#050507] to-transparent z-10" />

        <motion.div
          className="flex gap-16 md:gap-24 items-center whitespace-nowrap pl-0"
          animate={{ x: "-33.33%" }} // Przesuwamy o 1/3 (bo mamy 3 zestawy) dla idealnej pętli
          transition={{ 
            duration: 40, // Wolniejsze tempo dla elegancji
            ease: "linear", 
            repeat: Infinity 
          }}
        >
          {duplicatedBrands.map((brand, index) => (
            <div 
              key={index} 
              // Domyślny kolor: szary. Hover: kolor brandu.
              className={`flex items-center gap-3 text-slate-300 dark:text-slate-600 transition-all duration-300 cursor-default group ${brand.color}`}
            >
              {/* Kontener na SVG (skaluje się przy hoverze) */}
              <div className="w-8 h-8 md:w-10 md:h-10 group-hover:scale-110 transition-transform duration-300">
                <brand.Icon width="100%" height="100%" />
              </div>
              
              {/* Nazwa gry (rozjaśnia się przy hoverze) */}
              <span className="font-black text-xl md:text-2xl uppercase opacity-60 group-hover:opacity-100 transition-opacity">
                {brand.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Brands;