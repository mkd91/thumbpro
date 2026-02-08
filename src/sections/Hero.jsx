import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/UI';
import { stats } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';

const Hero = () => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex flex-col items-center pt-32 bg-transparent overflow-hidden">
      
      <div className="container mx-auto px-6 relative z-10 flex-grow flex flex-col justify-center items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative inline-block mb-8 group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-cyan-500 rounded-full blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative px-6 py-2 bg-white/80 dark:bg-slate-900/90 backdrop-blur-xl rounded-full border border-slate-200 dark:border-white/10 ring-1 ring-slate-200 dark:ring-white/10 flex items-center gap-2 shadow-xl">
              <motion.span 
                animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="text-amber-400 dark:text-amber-300"
              >
                ✨
              </motion.span>
              <span className="text-sm font-bold tracking-wide bg-gradient-to-r from-slate-700 to-slate-900 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
                {t.hero.badge}
              </span>
              <motion.span 
                animate={{ rotate: [0, -15, 15, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="text-amber-400 dark:text-amber-300"
              >
                ✨
              </motion.span>
            </div>
          </motion.div>

          {/* Nagłówek */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-8 text-slate-900 dark:text-white leading-tight transition-colors duration-300">
            {t.hero.title1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 dark:from-violet-400 dark:via-blue-400 dark:to-cyan-400">
              {t.hero.title2}
            </span>
          </h1>

          {/* Opis */}
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed transition-colors duration-300">
            {t.hero.desc}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              onClick={() => document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' })}
              className="w-full sm:w-auto group"
            >
              {t.hero.btnPrimary}
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full sm:w-auto border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
              onClick={() => document.getElementById('kontakt').scrollIntoView({ behavior: 'smooth' })}
            >
              {t.hero.btnSecondary}
            </Button>
          </div>
        </motion.div>
      </div>

      {/* STATYSTYKI Z EFEKTEM GLOW - NAPRAWIONE */}
      <div className="container mx-auto px-6 relative z-10 w-full pb-24 md:pb-32 pt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              // Wejście
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + (index * 0.05), duration: 0.1, ease: "easeOut" }}
              
              // Hover - NAPRAWA RESPONSYWNOŚCI
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px -15px rgba(139, 92, 246, 0.25), 0 0 25px -5px rgba(6, 182, 212, 0.15)",
                // ZMIANA: Używamy 'spring' (sprężyny) o wysokiej sztywności. 
                // To sprawia, że reakcja na najechanie i zjechanie jest błyskawiczna.
                transition: { type: "spring", stiffness: 400, damping: 25 }
              }}

              className="flex flex-col items-center justify-center p-5 rounded-2xl bg-white/60 dark:bg-slate-900/40 backdrop-blur-md border border-slate-200 dark:border-white/5 shadow-lg dark:shadow-none transition-colors duration-300 cursor-default"
            >
              <div className="text-violet-600 dark:text-violet-400 mb-2 p-2 bg-violet-100 dark:bg-violet-500/10 rounded-xl transition-all duration-300">
                {React.cloneElement(stat.icon, { size: 24 })}
              </div>
              
              <h3 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white mb-1 transition-colors">
                {stat.value}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider text-center">
                {/* Tłumaczenie statystyk */}
                {stat.id === 1 && t.stats.clients}
                {stat.id === 2 && t.stats.projects}
                {stat.id === 3 && t.stats.thumbnails}
                {stat.id === 4 && t.stats.years}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;