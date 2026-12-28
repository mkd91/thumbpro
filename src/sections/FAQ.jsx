import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Section, SectionTitle, cn } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

// Na stronach nisz i gier (`page`) pierwsze pytania dotyczą tego tematu, reszta jest wspólna. Symulator ma własne pytania (`questions`).
const FAQ = ({ page, questions: own }) => {
  const { t } = useLanguage();
  const [open, setOpen] = useState(0);

  const questions = own ?? [
    page ? { q: page.price, a: t.faq.price.a } : t.faq.price,
    ...(page?.insight ? [page.insight] : []),
    ...t.faq.questions,
  ];

  return (
    <Section id="faq">
      <div className="container-site">
        <SectionTitle>{t.faq.title}</SectionTitle>

        <ul data-reveal className="card mx-auto max-w-[780px] divide-y divide-ink-700 px-5 py-1 md:px-7">
          {questions.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q}>
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center justify-between gap-6 rounded-xl py-5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                >
                  <span className="text-[16px] font-semibold tracking-[-0.015em] md:text-[17px]">{item.q}</span>
                  <Plus
                    size={20}
                    className={cn("shrink-0 transition duration-300 ease-out", isOpen ? "rotate-45 text-signal-ink" : "text-paper-mute group-hover:text-paper")}
                  />
                </button>
                <div className={cn("grid transition-[grid-template-rows] duration-300 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                  <p className="overflow-hidden pr-12 leading-relaxed text-paper-dim">
                    <span className="block pb-6">{item.a}</span>
                  </p>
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
