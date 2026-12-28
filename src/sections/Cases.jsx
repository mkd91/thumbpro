import React from 'react';
import Quote from '../components/Quote';
import { Section, cn } from '../components/UI';
import Video from '../components/Video';
import { channels } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { formatSubscribers } from '../lib/number';
import { useYouTubeStats } from '../lib/youtube';

// Trzy filmy: duża miniatura po lewej, dwie mniejsze po prawej. Cztery: dwa rzędy po dwa
// (na telefonie duża, dwie małe i znowu duża).
const LAYOUTS = {
  3: {
    grid: 'content-between gap-y-5 lg:grid-cols-[2.9fr_1fr] lg:gap-y-4',
    big: (i) => i === 0,
    item: ['col-span-2 lg:col-span-1 lg:row-span-2', '', 'lg:self-end'],
    sizes: ['(min-width: 1200px) 800px, (min-width: 1024px) 66vw, 92vw', '(min-width: 1200px) 280px, (min-width: 1024px) 23vw, 46vw'],
  },
  4: {
    grid: 'gap-y-6 md:gap-y-8',
    half: true,
    big: (i) => i % 3 === 0,
    item: ['col-span-2 md:col-span-1', '', '', 'col-span-2 md:col-span-1'],
    sizes: ['(min-width: 1200px) 540px, (min-width: 768px) 45vw, 92vw', '(min-width: 1200px) 540px, 45vw'],
  },
};

// Strona gry: kanał klienta z jego filmami i cytat (jeśli mamy jego opinię)
const Cases = ({ game }) => {
  const { language, t } = useLanguage();
  const live = useYouTubeStats();
  const channel = channels.find((c) => c.game === game);
  const layout = LAYOUTS[channel.videos.length];

  return (
    <Section id="casos" className="pb-0 md:pb-0">
      <div className="container-site">
        <article data-reveal style={{ '--dy': '48px' }} className="card flex flex-col p-3 pb-5 md:p-5 md:pb-6">
          <header className="flex items-center gap-x-3 px-1 pb-4 pt-1 md:gap-x-4 md:pb-5 md:pt-0">
            <a href={channel.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="shrink-0">
              <img src={channel.avatar} alt="" referrerPolicy="no-referrer" className="h-11 w-11 rounded-full object-cover md:h-[52px] md:w-[52px]" />
            </a>
            <div className="min-w-0 flex-1">
              <h2 className="text-[17px] font-semibold leading-tight tracking-[-0.015em] text-paper md:text-[19px]">
                <a href={channel.url} target="_blank" rel="noopener noreferrer" className="transition-colors duration-300 hover:text-signal-ink">
                  {channel.name}
                </a>
              </h2>
              <p className="mt-1 text-[13px] text-paper-dim md:text-sm">
                {formatSubscribers(live.subscribers(channel), language)} {t.results.subscribers}
              </p>
            </div>
          </header>

          <ul className={cn("grid flex-1 grid-cols-2 gap-x-3 md:gap-x-5", layout.grid)}>
            {channel.videos.map((video, i) => (
              <li key={video.videoId} data-reveal className={layout.item[i]}>
                <Video video={video} big={layout.big(i)} half={layout.half} sizes={layout.sizes[layout.big(i) ? 0 : 1]} />
              </li>
            ))}
          </ul>
        </article>

        {channel.quote && (
          <div className="mt-14 md:mt-20">
            <Quote text={channel.quote[language]} name={channel.name} />
          </div>
        )}
      </div>
    </Section>
  );
};

export default Cases;
