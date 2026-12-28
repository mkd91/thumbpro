import React from 'react';
import { Slab, Rule } from '../components/UI';
import { legal } from '../data/legal';
import { useLanguage } from '../context/LanguageContext';

const LegalPage = () => {
  const { language, legal: page } = useLanguage();
  const { title, sections } = legal[language][page];

  return (
    <section id="top" className="relative pb-20 pt-[100px] md:pb-28 md:pt-[122px]">
      <Slab className="bottom-auto h-[230px] md:h-[280px]" />
      <Rule className="rule-slab top-[84px] md:top-[104px]" />
      <header className="container-site text-center">
        <h1 className="title text-[clamp(1.75rem,3.4vw,2.5rem)]">{title}</h1>
        <p className="mt-3 text-[15px] text-paper-dim">{legal[language].updated}</p>
      </header>
      <div className="mx-auto mt-24 max-w-[700px] space-y-10 px-5 text-[16px] leading-relaxed text-paper-dim md:mt-40">
        {sections.map(({ title: heading, body, links = [] }) => (
          <section key={heading} className="space-y-3">
            <h2 className="text-[20px] font-semibold tracking-[-0.02em] text-paper">{heading}</h2>
            {body.map((block) =>
              Array.isArray(block) ? (
                <ul key={block[0]} className="space-y-1.5">
                  {block.map((item) => <li key={item} className="break-words">{item}</li>)}
                </ul>
              ) : (
                <p key={block}>{block}</p>
              )
            )}
            {links.map(({ label, url }) => (
              <p key={url}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="font-medium text-paper underline underline-offset-4 transition-colors duration-300 hover:text-signal-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal">
                  {label}
                </a>
              </p>
            ))}
          </section>
        ))}
      </div>
    </section>
  );
};

export default LegalPage;
