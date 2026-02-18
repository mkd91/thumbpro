import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, PenTool, LineChart, ArrowDown } from 'lucide-react';
import { Section, SectionHeader, cn } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

const Workflow = () => {
  const { t } = useLanguage();

  const icons = [MessageSquare, PenTool, LineChart];

  return (
    <Section id="workflow" className="relative">
      <SectionHeader 
        title={t.workflow.title} 
        subtitle={t.workflow.subtitle} 
      />

      <div className="container mx-auto px-6 max-w-5xl">
        <div className="relative">
          {/* Linia łącząca (Pionowa na środku) */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-600/0 via-violet-600/50 to-violet-600/0 md:-translate-x-1/2 border-l-2 border-dashed border-slate-800 dark:border-white/10" />

          <div className="space-y-12 md:space-y-24">
            {t.workflow.steps.map((step, index) => {
              const Icon = icons[index];
              const isEven = index % 2 === 0;

              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className={cn(
                    "relative flex flex-col md:flex-row items-center gap-8",
                    isEven ? "md:flex-row" : "md:flex-row-reverse"
                  )}
                >
                  {/* Ikona na środku */}
                  <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 w-16 h-16 rounded-full bg-[#0a0a0f] border-4 border-slate-900 dark:border-[#0a0a0f] z-10 flex items-center justify-center shadow-[0_0_20px_rgba(139,92,246,0.3)]">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white">
                      <Icon size={24} />
                    </div>
                  </div>

                  {/* Treść (Text) */}
                  <div className={cn(
                    "ml-24 md:ml-0 md:w-1/2 p-6 rounded-2xl bg-white/50 dark:bg-white/5 border border-slate-200 dark:border-white/5 backdrop-blur-sm hover:border-violet-500/30 transition-colors duration-300",
                    isEven ? "md:mr-auto md:text-right md:pr-12" : "md:ml-auto md:text-left md:pl-12"
                  )}>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  {/* Pusta przestrzeń po drugiej stronie dla balansu na desktopie */}
                  <div className="hidden md:block md:w-1/2" />
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Sekcja dolna (CTA) */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mt-20 pt-10 border-t border-slate-200 dark:border-white/5"
        >
           <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-2">
            {t.workflow.bottomText}
          </h3>
          <p className="text-slate-500 dark:text-slate-400 mb-8">
            {t.workflow.bottomSub}
          </p>
          
          <motion.div 
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex justify-center text-violet-500"
          >
            <ArrowDown size={32} />
          </motion.div>
        </motion.div>

      </div>
    </Section>
  );
};

export default Workflow;