import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Section, SectionTitle, cn } from '../components/UI';
import { games } from '../data/games';
import { useLanguage } from '../context/LanguageContext';

// Na stronach gier pierwsze pytania dotyczą tej gry, reszta jest wspólna. Symulator ma własne pytania (`questions`).
const FAQ = ({ game, questions: own }) => {
  const { language, t } = useLanguage();
  const [open, setOpen] = useState(null);

  const page = game && games[game][language];
  const questions = own ?? [
    page ? { q: page.price, a: t.faq.price.a } : t.faq.price,
    ...(page?.insight ? [page.insight] : []),
    ...t.faq.questions,
  ];

  return (
    <Section id="faq">
      <div className="container-site">
        <SectionTitle>{t.faq.title}</SectionTitle>

        <ul data-reveal className="card mx-auto max-w-[780px] divide-y divide-ink-700/80 px-5 py-1.5 md:px-8 md:py-2">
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
                  <span
                    className={cn(
                      "grid h-8 w-8 shrink-0 place-items-center rounded-full transition duration-300 ease-out",
                      isOpen ? "gloss" : "bg-signal-soft/[0.16] text-signal-ink group-hover:bg-signal-soft/30"
                    )}
                  >
                    <Plus size={16} strokeWidth={2.5} className={cn("transition-transform duration-300 ease-out", isOpen && "rotate-45")} />
                  </span>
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
