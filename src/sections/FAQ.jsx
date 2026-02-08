import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Section, SectionHeader, cn } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

const FAQ = () => {
  const { t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (i) => {
    setActiveIndex(activeIndex === i ? null : i);
  };

  return (
    <Section id="faq" className="max-w-4xl mx-auto px-6">
      <SectionHeader 
        title={t.faq.title} 
        subtitle={t.faq.subtitle} 
      />
      
      <div className="space-y-4">
        {t.faq.questions.map((faq, i) => (
          <div key={i} className="border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden bg-white/60 dark:bg-slate-900/30 transition-colors duration-300">
            <button 
              onClick={() => toggle(i)}
              className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
            >
              {/* Pytanie jest wycentrowane w pionie dzięki 'items-center' w buttonie */}
              <span className="font-semibold text-slate-900 dark:text-white transition-colors pr-4">
                {faq.q}
              </span>
              <ChevronDown 
                className={cn("text-slate-400 shrink-0 transition-transform duration-300", activeIndex === i ? "rotate-180" : "")} 
              />
            </button>
            <AnimatePresence>
              {activeIndex === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  {/* NAPRAWA: Usunąłem 'pt-0', teraz jest samo 'p-6', co daje odstęp od górnej kreski */}
                  <div className="p-6 text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-200 dark:border-white/5 transition-colors">
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default FAQ;