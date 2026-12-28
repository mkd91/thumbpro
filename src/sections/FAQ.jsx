import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Section, SectionTitle } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

// Każde pytanie to osobna karta; otwarta ciemnieje (style: .qa w index.css).
// Na stronach nisz i gier (`page`) pierwsze pytania dotyczą tego tematu, reszta jest wspólna. Symulator ma własne pytania (`questions`).
const FAQ = ({ page, questions: own }) => {
  const { t } = useLanguage();
  const [open, setOpen] = useState([0]);

  const questions = own ?? [
    page ? { q: page.price, a: t.faq.price.a } : t.faq.price,
    ...(page?.insight ? [page.insight] : []),
    ...t.faq.questions,
  ];
  const toggle = (i) => setOpen((list) => (list.includes(i) ? list.filter((n) => n !== i) : [...list, i]));

  return (
    <Section id="faq">
      <div className="container-site">
        <SectionTitle>{t.faq.title}</SectionTitle>

        <ul className="mx-auto grid max-w-[760px] gap-3">
          {questions.map((item, i) => {
            const isOpen = open.includes(i);
            return (
              <li key={item.q} data-reveal style={{ '--d': `${Math.min(i, 5) * 60}ms` }}>
                <div data-open={isOpen || undefined} className="qa card">
                  {/* Motyw na środku, a nie na karcie: jej tło ma przygasać płynnie */}
                  <div data-theme={isOpen ? 'dark' : undefined} className="text-paper transition-colors duration-300">
                    <button
                      onClick={() => toggle(i)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 rounded-[16px] px-5 py-[19px] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-signal md:px-6"
                    >
                      <span className="text-[16px] font-semibold tracking-[-0.015em] md:text-[17px]">{item.q}</span>
                      <ChevronDown size={20} strokeWidth={2.4} className="qa-arrow shrink-0" />
                    </button>
                    <div className="qa-body">
                      <p className="overflow-hidden pl-5 pr-12 text-[16px] leading-relaxed text-paper-dim md:pl-6 md:pr-16">
                        <span className="block pb-6">{item.a}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
};

export default FAQ;
