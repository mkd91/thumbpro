import React from 'react';
import Folder from '../components/Folder';
import Quote from '../components/Quote';
import { Section, ViewsPill } from '../components/UI';
import Video, { ViewsLabel } from '../components/Video';
import Contact from '../sections/Contact';
import { creatorVideos, creators } from '../data/data';
import { games } from '../data/games';
import { useLanguage } from '../context/LanguageContext';
import { formatSubscribers, sum } from '../lib/number';
import { useYouTubeStats } from '../lib/youtube';

const outside = { target: '_blank', rel: 'noopener noreferrer' };

// Strona jednego twórcy (np. /creadores/black): wszystkie jego miniatury z wyświetleniami, opinia i pozostałe teczki
const CreatorPage = ({ creator: id }) => {
  const { language, t } = useLanguage();
  const live = useYouTubeStats();
  const creator = creators.find((c) => c.id === id);
  const { client, groups, quote } = creator;
  const all = creatorVideos(creator);
  const views = sum(all.map(live.views));
  const subscribers = (channel) => `${formatSubscribers(live.subscribers(channel), language)} ${t.results.subscribers}`;

  return (
    <>
      <section id="top" className="pb-20 pt-24 md:pb-28 md:pt-36">
        <div className="container-site">
          <header className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-5 md:mb-10 md:gap-x-7">
            <a href={client.url} {...outside} tabIndex={-1} aria-hidden="true" className="shrink-0">
              <img
                data-land="creator-avatar"
                style={{ viewTransitionName: 'creator-avatar' }}
                src={client.image}
                alt=""
                className="h-[72px] w-[72px] rounded-full object-cover shadow-soft md:h-[100px] md:w-[100px] lg:h-[124px] lg:w-[124px]"
              />
            </a>
            <div className="min-w-0">
              <h1 className="poster text-[min(13vw,4rem)] md:text-[5.75rem] lg:text-[7.25rem]">
                <span className="sr-only">{t.creators.heading} </span>
                <span className="inline-block animate-word-in">{client.short}</span>
              </h1>
              {/* Przy dwóch kanałach subskrypcje są w ich nagłówkach */}
              {groups.length === 1 && (
                <p className="mt-1.5 animate-fade text-[15px] text-paper-dim [animation-delay:160ms] md:mt-2 md:text-[17px]">
                  <a href={client.url} {...outside} className="transition-colors duration-300 hover:text-signal-ink">{subscribers(client)}</a>
                </p>
              )}
            </div>
            {views > 0 && (
              <ViewsPill live className="animate-fade [animation-delay:260ms] md:mb-2 md:ml-auto md:self-end"><ViewsLabel views={views} /></ViewsPill>
            )}
          </header>

          <div className="grid gap-16 md:gap-24">
            {groups.map(({ channel, videos }) => (
              <div key={channel.name}>
                {/* Dwa kanały jednego twórcy: każdy ma swój nagłówek */}
                {groups.length > 1 && (
                  <div className="mb-5 flex items-baseline justify-between gap-4 md:mb-7">
                    <h2 className="title text-[clamp(1.5rem,3vw,2.25rem)]">{games[channel.game].name[language]}</h2>
                    <a href={channel.url} {...outside} className="shrink-0 text-[14px] text-paper-dim transition-colors duration-300 hover:text-signal-ink md:text-[16px]">
                      {subscribers(channel)}
                    </a>
                  </div>
                )}
                <ul className="grid gap-x-6 gap-y-9 md:grid-cols-2 md:gap-y-12">
                  {videos.map((video, i) => {
                    // Przy nieparzystej liczbie pierwsza miniatura zajmuje cały rząd
                    const big = i === 0 && videos.length % 2 === 1;
                    const place = all.indexOf(video);
                    const lands = place < 3;
                    return (
                      <li key={video.videoId ?? video.img} {...(!lands && { 'data-reveal': '' })} style={{ '--d': `${(i % 2) * 90}ms` }} className={big ? "md:col-span-2" : undefined}>
                        <Video
                          raised
                          big={big}
                          video={video}
                          land={lands ? `sheet-${place}` : undefined}
                          sizes={big ? "(min-width: 1200px) 1136px, 92vw" : "(min-width: 1200px) 556px, (min-width: 768px) 45vw, 92vw"}
                        />
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container-site">
        <Quote text={quote[language]} name={client.name} />
      </div>

      <Section className="pb-10 md:pb-12">
        <nav aria-label={t.creators.more} className="container-site">
          <ul className="flex justify-center gap-5 pt-14 [--k:0.44] max-[359px]:[--k:0.38] sm:gap-14 sm:[--k:0.72] md:gap-24 md:pt-20">
            {creators.filter((c) => c.id !== id).map((other, i) => (
              <li key={other.id}><Folder compact creator={other} index={i} /></li>
            ))}
          </ul>
        </nav>
      </Section>

      <Contact />
    </>
  );
};

export default CreatorPage;
