import React from 'react';
import Quote from '../components/Quote';
import { Section, ViewsPill, cn } from '../components/UI';
import Video, { ViewsLabel } from '../components/Video';
import { channels } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { formatSubscribers, sum } from '../lib/number';
import { useYouTubeStats } from '../lib/youtube';

// Strona gry: kanał klienta z trzema filmami (duża miniatura po lewej, dwie mniejsze po prawej) i jego cytat
const Cases = ({ game }) => {
  const { language, t } = useLanguage();
  const live = useYouTubeStats();
  const channel = channels.find((c) => c.game === game);

  return (
    <Section id="casos" className="pb-0 md:pb-0">
      <div className="container-site">
        <article data-reveal className="card flex flex-col p-3 pb-5 md:p-5 md:pb-6">
          <header className="flex flex-wrap items-center gap-x-3 gap-y-3 px-1 pb-4 pt-1 sm:flex-nowrap md:gap-x-4 md:pb-5 md:pt-0">
            <a href={channel.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="shrink-0">
              <img src={channel.avatar} alt="" referrerPolicy="no-referrer" className="h-11 w-11 rounded-full object-cover md:h-[52px] md:w-[52px]" />
            </a>
            <div className="min-w-0 flex-1 max-sm:basis-[calc(100%-56px)]">
              <h2 className="text-[17px] font-semibold leading-tight tracking-[-0.015em] text-paper md:text-[19px]">
                <a href={channel.url} target="_blank" rel="noopener noreferrer" className="transition-colors duration-300 hover:text-signal-ink">
                  {channel.name}
                </a>
              </h2>
              <p className="mt-1 text-[13px] text-paper-dim md:text-sm">
                {formatSubscribers(live.subscribers(channel), language)} {t.results.subscribers}
              </p>
            </div>
            <ViewsPill live className="max-sm:ml-14"><ViewsLabel views={sum(channel.videos.map(live.views))} /></ViewsPill>
          </header>

          <ul className="grid flex-1 grid-cols-2 content-between gap-x-3 gap-y-5 md:gap-x-5 lg:grid-cols-[2.9fr_1fr] lg:gap-y-4">
            {channel.videos.map((video, i) => (
              <li key={video.videoId} className={cn(i === 0 && "col-span-2 lg:col-span-1 lg:row-span-2", i === 2 && "lg:self-end")}>
                <Video
                  video={video}
                  big={i === 0}
                  sizes={i === 0 ? "(min-width: 1200px) 800px, (min-width: 1024px) 66vw, 92vw" : "(min-width: 1200px) 280px, (min-width: 1024px) 23vw, 46vw"}
                />
              </li>
            ))}
          </ul>
        </article>

        <div className="mt-14 md:mt-20">
          <Quote text={channel.quote[language]} name={channel.name} />
        </div>
      </div>
    </Section>
  );
};

export default Cases;
