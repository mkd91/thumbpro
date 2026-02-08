import React from 'react';
import { Section, StaggerContainer, StaggerItem } from '../components/UI';
import { stats } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';

const Metrics = () => {
  const { t } = useLanguage();

  return (
    <Section className="py-10 border-y border-slate-200 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.02] transition-colors duration-300">
      <div className="container mx-auto px-6">
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <StaggerItem 
              key={stat.id}
              className="flex flex-col items-center text-center p-4"
            >
              <div className="text-violet-600 dark:text-violet-500 mb-3 p-3 bg-violet-100 dark:bg-violet-500/10 rounded-full transition-colors duration-300">
                {stat.icon}
              </div>
              
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-1 transition-colors duration-300">
                {stat.value}
              </h3>
              
              <p className="text-sm text-slate-600 dark:text-slate-500 font-medium uppercase tracking-wider transition-colors duration-300">
                {/* TŁUMACZENIE STATYSTYK PO ID */}
                {stat.id === 1 && t.stats.clients}
                {stat.id === 2 && t.stats.projects}
                {stat.id === 3 && t.stats.thumbnails}
                {stat.id === 4 && t.stats.years}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </Section>
  );
};

export default Metrics;