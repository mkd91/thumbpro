import React from 'react';
import { ArrowUp, Check, Type } from 'lucide-react';
import { Section, SectionTitle } from '../components/UI';
import { useLanguage } from '../context/LanguageContext';

const LAYERS = ['fondo', 'persona', 'tuits']; // od najgłębszej (public/proceso)
const FINAL = '/antes-despues/1-despues-640.webp'; // ta sama miniatura co w "antes / después"

// 1. Wiadomość od klienta: tytuł i pomysł, naszkicowany tak, jak wygląda miniatura w kolejnych krokach
const Brief = () => (
  <span className="brief relative block w-[258px] rounded-[18px] bg-ink-900 p-3.5 shadow-float">
    <span className="flex items-center gap-3">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-ink-800 text-paper"><Type size={17} strokeWidth={2.4} /></span>
      <span className="flex-1 space-y-2">
        <span className="block h-2.5 w-full rounded-full bg-paper/[0.16]" />
        <span className="block h-2.5 w-3/5 rounded-full bg-paper/[0.09]" />
      </span>
    </span>
    <svg viewBox="0 0 230 129" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="sketch mt-3.5 block w-full rounded-[11px] bg-ink-800 text-paper-mute">
      <path className="text-signal" pathLength="1" d="M138 60 L156 52 L172 66 L190 58 L207 88" stroke="currentColor" />
      <path pathLength="1" d="M71 129 C73 104 92 98 115 98 C138 98 157 104 159 129" />
      <path pathLength="1" d="M115 33 C131 33 138 45 137 59 C136 76 127 87 115 87 C103 87 94 76 93 59 C92 45 99 33 115 33 Z" />
      <path pathLength="1" d="M17 17 H74 C77 17 79 19 79 22 V41 C79 44 77 46 74 46 H22 C19 46 17 44 17 41 Z M27 27 H50 M27 36 H63" />
      <path pathLength="1" d="M156 13 H209 C212 13 214 15 214 18 V34 C214 37 212 39 209 39 H156 C153 39 151 37 151 34 V18 C151 15 153 13 156 13 Z M161 22 H184 M161 30 H197" />
    </svg>
    <span className="brief-send accent absolute -bottom-3.5 -right-3.5 grid h-11 w-11 place-items-center rounded-full"><ArrowUp size={20} strokeWidth={2.6} /></span>
  </span>
);

// 2. Miniatura rozłożona na warstwy
const Design = () => (
  <span className="layers relative block aspect-video w-[250px] md:w-[268px]">
    {LAYERS.map((name, i) => (
      <span key={name} style={{ '--i': i }} className={i ? 'layer' : 'layer layer-base'}>
        <img src={`/proceso/${name}.webp`} alt="" width="960" height="540" loading="lazy" className="h-full w-full rounded-[inherit]" />
      </span>
    ))}
  </span>
);

// 3. Poprawki: wersja robocza zostaje z tyłu, a na nią wjeżdża gotowa
const Review = () => (
  <span className="relative block w-[262px]">
    <img src="/proceso/sin-corregir.webp" alt="" width="640" height="360" loading="lazy" className="review-draft aspect-video w-full rounded-[12px]" />
    <span className="review-final absolute inset-0">
      <img src={FINAL} alt="" width="640" height="360" loading="lazy" className="aspect-video w-full rounded-[12px] shadow-thumb" />
      <span className="review-check accent absolute -right-4 -top-4 grid h-11 w-11 place-items-center rounded-full"><Check size={21} strokeWidth={3} /></span>
    </span>
  </span>
);

const SCENES = [Brief, Design, Review];

// Trzy kroki, każdy z małą sceną z prawdziwej miniatury (ruch: .reveal-scene w index.css)
const Workflow = () => {
  const { t } = useLanguage();

  return (
    <Section id="proceso">
      <div className="container-site">
        <SectionTitle>{t.workflow.title}</SectionTitle>

        <ol className="grid gap-4 md:gap-5 lg:grid-cols-3">
          {t.workflow.steps.map((step, i) => {
            const Scene = SCENES[i];
            return (
              <li key={step.title} data-reveal="scene" style={{ '--d': `${i * 110}ms` }} className="card overflow-hidden md:max-lg:grid md:max-lg:grid-cols-2">
                <div aria-hidden="true" className="wash grid h-[256px] place-items-center overflow-hidden md:h-[280px]">
                  <span className="lg:max-xl:scale-[0.88] max-[359px]:scale-[0.88]"><Scene /></span>
                </div>
                <div className="flex gap-4 px-6 pb-7 pt-6 md:px-7 md:pb-8 md:max-lg:items-center">
                  <span className="accent grid h-8 w-8 shrink-0 place-items-center rounded-[10px] text-[15px] font-semibold tabular-nums">{i + 1}</span>
                  <div className="pt-px">
                    <h3 className="title text-[20px] !leading-[1.4] !tracking-[-0.03em]">{step.title}</h3>
                    <p className="mt-1 text-balance text-[16px] leading-relaxed text-paper-dim">{step.desc}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
};

export default Workflow;
