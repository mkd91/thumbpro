import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { Section, SectionHeader, cn } from '../components/UI';
import { allProjects, successCases } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';

const Portfolio = () => {
  const { t, language } = useLanguage();
  
  const [activeCategory, setActiveCategory] = useState(t.portfolio.filterAll);
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);

  const ITEMS_PER_PAGE = 8;

  useEffect(() => {
    setActiveCategory(t.portfolio.filterAll);
    setCurrentPage(0);
  }, [t.portfolio.filterAll]);

  const uniqueCategories = [t.portfolio.filterAll, ...new Set(allProjects.map(item => item.category))];

  const filteredItems = activeCategory === t.portfolio.filterAll
    ? allProjects 
    : allProjects.filter(item => item.category === activeCategory);

  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);

  useEffect(() => {
    setCurrentPage(0);
    setDirection(0);
  }, [activeCategory]);

  const nextPage = () => {
    if (totalPages > 1) {
      setDirection(1);
      setCurrentPage((prev) => (prev + 1) % totalPages);
    }
  };

  const prevPage = () => {
    if (totalPages > 1) {
      setDirection(-1);
      setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
    }
  };

  const currentItems = filteredItems.slice(
    currentPage * ITEMS_PER_PAGE, 
    (currentPage + 1) * ITEMS_PER_PAGE
  );

  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 30 : -30,
      opacity: 0,
      scale: 0.98
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 30 : -30,
      opacity: 0,
      scale: 0.98
    })
  };

  return (
    <Section id="portfolio" className="bg-transparent relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 dark:bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <SectionHeader 
        title={t.portfolio.title} 
        subtitle={t.portfolio.subtitle} 
      />

      {/* FILTRY */}
      <div className="container mx-auto px-6 mb-12">
        <div className="flex flex-wrap justify-center gap-3">
          {uniqueCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border",
                activeCategory === cat 
                  ? "bg-primary border-primary text-white shadow-lg shadow-primary/25 scale-105" 
                  : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:bg-white/5 dark:border-white/10 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/10"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* SLIDER Z MINIATURAMI */}
      <div className="container mx-auto px-6 mb-24 relative group/slider">
        
        <div className="flex items-center gap-4">
          <button 
            onClick={prevPage}
            disabled={totalPages <= 1}
            className={`p-3 rounded-full border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md text-slate-900 dark:text-white hover:bg-primary hover:text-white hover:border-primary transition-all z-20 hidden md:flex ${totalPages <= 1 ? 'opacity-0 pointer-events-none' : ''}`}
          >
            <ChevronLeft size={24} />
          </button>

          <div className="flex-grow min-h-[400px] relative overflow-hidden"> 
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div 
                key={currentPage + activeCategory}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "tween", ease: "easeInOut", duration: 0.4 },
                  opacity: { duration: 0.3 },
                  scale: { duration: 0.4 }
                }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {currentItems.map((item) => (
                  <motion.div 
                    layout
                    key={item.id} 
                    className="group relative aspect-video rounded-2xl overflow-hidden cursor-pointer shadow-lg bg-slate-900 border border-slate-200 dark:border-white/5"
                  >
                    <img 
                      src={item.img} 
                      alt={`Miniatura ${item.category}`} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                      loading="lazy"
                    />
                    
                    {/* USUNIĘTO: Badge z nazwą kategorii w rogu */}
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          <button 
            onClick={nextPage}
            disabled={totalPages <= 1}
            className={`p-3 rounded-full border border-slate-200 dark:border-white/10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md text-slate-900 dark:text-white hover:bg-primary hover:text-white hover:border-primary transition-all z-20 hidden md:flex ${totalPages <= 1 ? 'opacity-0 pointer-events-none' : ''}`}
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {totalPages > 1 && (
          <div className="hidden md:flex justify-center mt-8 gap-2">
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentPage ? 1 : -1);
                  setCurrentPage(index);
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  currentPage === index 
                    ? "bg-primary w-6" 
                    : "bg-slate-300 dark:bg-white/20 hover:bg-primary/50"
                }`}
              />
            ))}
          </div>
        )}

        {/* NAWIGACJA MOBILE */}
        {totalPages > 1 && (
          <div className="flex md:hidden justify-center gap-6 mt-8">
             <button onClick={prevPage} className="p-3 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-900 dark:text-white hover:bg-primary hover:text-white transition-all">
              <ChevronLeft size={24} />
            </button>
            <span className="flex items-center text-sm text-slate-500">
              {currentPage + 1} / {totalPages}
            </span>
             <button onClick={nextPage} className="p-3 rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900 text-slate-900 dark:text-white hover:bg-primary hover:text-white transition-all">
              <ChevronRight size={24} />
            </button>
          </div>
        )}
      </div>

      {/* --- CASE STUDIES --- */}
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 transition-colors">
            {t.portfolio.casesTitle} <span className="text-gradient">{t.portfolio.casesTitleHighlight}</span>
          </h3>
          <p className="text-slate-600 dark:text-slate-400 transition-colors">
            {t.portfolio.casesDesc}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {successCases && successCases.map((caseStudy, index) => (
            <motion.div 
              key={caseStudy.id || Math.random()} 
              
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}

              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 20px 40px -15px rgba(139, 92, 246, 0.25), 0 0 25px -5px rgba(6, 182, 212, 0.15)",
                transition: { duration: 0.3 }
              }}

              className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-white/5 rounded-3xl overflow-hidden shadow-lg dark:shadow-none transition-colors duration-300 cursor-default flex flex-col"
            >
              <div className="relative aspect-video w-full overflow-hidden shrink-0 bg-slate-900">
                <img 
                  src={caseStudy.img} 
                  alt={caseStudy.title} 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                
                {/* USUNIĘTO: Badge z nazwą gry w rogu */}
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-6 hover:text-primary transition-colors">
                  {caseStudy.title}
                </h4>

                <div className="space-y-4 mb-8">
                  {caseStudy.stats && caseStudy.stats.map((stat, i) => (
                    <div key={i} className="flex items-center justify-between text-sm border-b border-slate-100 dark:border-white/5 pb-2 last:border-0 last:pb-0 transition-colors">
                      <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                        {stat.icon}
                        <span>
                          {stat.label === "Canal" && t.portfolio.cardStats.channel}
                          {stat.label === "Visualizaciones" && t.portfolio.cardStats.views}
                          {stat.label === "CTR" && t.portfolio.cardStats.ctr}
                          {stat.label === "Impresiones" && t.portfolio.cardStats.impressions}
                          {!["Canal", "Visualizaciones", "CTR", "Impresiones"].includes(stat.label) && stat.label}
                        </span>
                      </div>
                      <div className={cn("font-bold", stat.trend === 'up' ? "text-green-500 dark:text-green-400 flex items-center gap-1" : "text-slate-800 dark:text-white")}>
                        {stat.value}
                        {stat.trend === 'up' && <TrendingUp size={12} />}
                      </div>
                    </div>
                  ))}
                </div>

                <a 
                  href={caseStudy.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto w-full py-3 rounded-xl bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 font-bold hover:bg-violet-600 hover:text-white dark:hover:bg-violet-600 transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                >
                  <ExternalLink size={18} className="group-hover/btn:scale-110 transition-transform" />
                  {language === 'es' ? 'Ver en YouTube' : 'Watch on YouTube'}
                </a>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Portfolio;