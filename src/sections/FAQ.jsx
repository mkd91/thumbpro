import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Section, cn } from '../components/UI';
import { games } from '../data/games';
import { useLanguage } from '../context/LanguageContext';

// Na stronach gier pierwsze pytania dotyczą tej gry, reszta jest wspólna
const FAQ = ({ game }) => {
  const { language, t } = useLanguage();
  const [open, setOpen] = useState(null);

  const page = game && games[game][language];
  const questions = [
    page ? { q: page.price, a: t.faq.price.a } : t.faq.price,
    ...(page?.insight ? [page.insight] : []),
    ...t.faq.questions,
  ];

  return (
    <Section id="faq" className="border-t border-ink-700">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div data-reveal className="lg:col-span-4">
          <h2 className="display text-[clamp(2.25rem,4.4vw,3.75rem)]">{t.faq.title}</h2>
          <p className="mt-6 text-paper-dim">
            {t.faq.desc}{' '}
            <a href="#contacto" className="text-paper underline underline-offset-4 decoration-ink-700 hover:decoration-signal">
              {t.faq.descLink}
            </a>
          </p>
        </div>

        <ul data-reveal style={{ '--d': '80ms' }} className="border-t border-ink-700 lg:col-span-7 lg:col-start-6">
          {questions.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={item.q} className="border-b border-ink-700">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="text-lg md:text-xl font-medium text-paper">{item.q}</span>
                  <Plus
                    size={20}
                    className={cn("shrink-0 text-paper-dim transition-transform duration-300", isOpen && "rotate-45 text-signal")}
                  />
                </button>
                <div
                  className={cn(
                    "grid transition-[grid-template-rows] duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <p className="overflow-hidden pr-10 text-paper-dim leading-relaxed">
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
