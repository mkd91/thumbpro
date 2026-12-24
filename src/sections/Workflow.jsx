import React from 'react';
import { Section, SectionTitle } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

// Kroki zapalają się po kolei: pomarańczowa linia dochodzi do numeru, a wtedy ten się wypełnia (.steps w index.css)
const Workflow = () => {
  const { t } = useLanguage();

  return (
    <Section id="proceso">
      <div className="container-site">
        <SectionTitle>{t.workflow.title}</SectionTitle>

        <ol data-reveal="steps" className="steps mx-auto grid max-w-[980px] md:grid-cols-3">
          {t.workflow.steps.map((step, i) => (
            <li key={step.title} style={{ '--i': i }} className="relative flex gap-5 pb-10 last:pb-0 md:block md:px-3 md:pb-0 md:text-center">
              {i < t.workflow.steps.length - 1 && <span aria-hidden="true" className="step-line" />}
              <span className="step-number gloss relative grid h-12 w-12 shrink-0 place-items-center rounded-full text-[17px] font-bold tabular-nums md:mx-auto">{i + 1}</span>
              <span className="block pt-2.5 md:pt-5">
                <h3 className="text-xl font-bold tracking-[-0.025em]">{step.title}</h3>
                <p className="mt-1.5 text-balance text-[15px] leading-relaxed text-paper-dim md:mx-auto md:mt-2 md:max-w-[26ch]">{step.desc}</p>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
};

export default Workflow;
