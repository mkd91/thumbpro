import React from 'react';
import { ArrowLeft } from 'lucide-react';
import Folder from '../components/Folder';
import Gallery from '../components/Gallery';
import Quote from '../components/Quote';
import { Section, cn } from '../components/UI';
import Video from '../components/Video';
import Contact from '../sections/Contact';
import { creatorVideos, creators } from '../data/data';
import { games } from '../data/games';
import { useLanguage } from '../context/LanguageContext';
import { formatSubscribers, formatWhole } from '../lib/number';
import { pathFor } from '../lib/routes';
import { useYouTubeStats } from '../lib/youtube';

const outside = { target: '_blank', rel: 'noopener noreferrer' };
// Nazwa dla przejścia między stronami (patrz Folder, index.html i index.css)
const lands = (name, style) => ({ 'data-land': name, style: { ...style, viewTransitionName: name } });

// Tył teczki twórcy na całą szerokość strony. W przejściu ze strony głównej (Folder) mała teczka rośnie właśnie do niego.
const FolderBack = ({ panel: [top, bottom], className }) => (
  <div aria-hidden="true" {...lands('folder-back')} className={cn("absolute [--tab:38px] md:[--tab:46px]", className)}>
    <span className="absolute left-0 top-0 h-[calc(var(--tab)+1px)] w-[132px] rounded-tl-[28px] md:w-[178px] md:rounded-tl-[44px]" style={{ background: top }} />
    <svg viewBox="0 0 60 40" preserveAspectRatio="none" className="absolute left-[131px] top-0 h-[calc(var(--tab)+1px)] w-[62px] md:left-[177px] md:w-[76px]">
      <path d="M0 0 C34 0 24 40 60 40 H0 Z" fill={top} />
    </svg>
    <span
      className="absolute inset-x-0 bottom-0 top-[var(--tab)] rounded-[28px] rounded-tl-none md:rounded-[44px] md:rounded-tl-none"
      style={{ background: `linear-gradient(180deg, ${top} 40px, ${bottom})` }}
    />
  </div>
);

// Strona jednego twórcy (np. /creadores/black): otwarta teczka w jego kolorze, filmy z wyświetleniami,
// pozostałe miniatury, opinia i teczki innych twórców
const CreatorPage = ({ creator: id }) => {
  const { language, t } = useLanguage();
  const live = useYouTubeStats();
  const creator = creators.find((c) => c.id === id);
  const { client, groups, quote, made, panel, onPanel } = creator;
  const all = creatorVideos(creator);
  const subscribers = (channel) => `${formatSubscribers(live.subscribers(channel), language)} ${t.results.subscribers}`;

  const heading = ({ channel }, light) =>
    // Dwa kanały jednego twórcy: każdy ma swój nagłówek
    groups.length > 1 && (
      <div className="mb-5 flex items-baseline justify-between gap-4 md:mb-7">
        <h2 className="title text-[clamp(1.5rem,3vw,2.25rem)]">{games[channel.game].name[language]}</h2>
        <a href={channel.url} {...outside} className={cn("shrink-0 text-[14px] transition-opacity duration-300 hover:opacity-70 md:text-[16px]", !light && "text-paper-dim")}>
          {subscribers(channel)}
        </a>
      </div>
    );

  // Pierwsza miniatura kanału zajmuje cały rząd
  const card = (video, i) => {
    const big = i === 0;
    const place = all.indexOf(video);
    const flies = place < 3; // wystawała z teczki
    return (
      <li key={video.videoId} {...(!flies && { 'data-reveal': '' })} style={{ '--d': `${(i % 2) * 90}ms` }} className={big ? "md:col-span-full" : undefined}>
        <Video
          raised
          big={big}
          video={video}
          land={flies ? `sheet-${place}` : undefined}
          sizes={big ? "(min-width: 1200px) 1136px, 92vw" : "(min-width: 1200px) 556px, (min-width: 768px) 45vw, 92vw"}
        />
      </li>
    );
  };

  return (
    <>
      <section id="top" data-creator={id} className="relative pb-20 pt-[84px] md:pb-28 md:pt-[104px]">
        <div className="relative [--thumb:calc((min(100vw,1200px)-40px)*0.5625)] md:[--thumb:calc((min(100vw,1200px)-64px)*0.5625)]">
          {/* Teczka kończy się w połowie pierwszej miniatury */}
          <FolderBack panel={panel} className="inset-x-2 bottom-[calc(84px+var(--thumb)*0.42)] top-0 md:inset-x-3.5 md:bottom-[calc(56px+var(--thumb)*0.46)]" />

          <a
            href={`${pathFor(language)}#casos`}
            {...lands('creator-back', { color: onPanel })}
            className="group absolute left-[30px] top-px z-10 flex h-[38px] items-center gap-1.5 rounded-full text-[14px] font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-current md:left-[42px] md:h-[46px] md:text-[15px]"
          >
            <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
            {t.creators.all}
          </a>

          <div className="container-site relative pt-[38px] md:pt-[46px]">
            <header style={{ color: onPanel }} className="mb-7 mt-7 flex items-center gap-x-4 md:mb-11 md:mt-12 md:gap-x-7">
              <a href={client.url} {...outside} tabIndex={-1} aria-hidden="true" className="shrink-0">
                <img
                  {...lands('creator-avatar')}
                  src={client.image}
                  alt=""
                  className="h-[72px] w-[72px] rounded-full object-cover shadow-[0_10px_24px_-10px_rgb(20_8_2/0.6)] md:h-[100px] md:w-[100px] lg:h-[124px] lg:w-[124px]"
                />
              </a>
              <div {...lands('creator-title')} className="min-w-0">
                <h1 className="poster text-[min(12.4vw,4rem)] md:text-[5.75rem] lg:text-[7.25rem]">
                  <span className="sr-only">{t.creators.heading} </span>
                  <span className="inline-block animate-word-in">{client.short}</span>
                </h1>
                <p className="mt-1.5 flex animate-fade flex-wrap gap-x-4 text-[15px] font-medium [animation-delay:160ms] md:mt-2 md:text-[17px]">
                  {/* Przy dwóch kanałach subskrypcje są w ich nagłówkach */}
                  {groups.length === 1 && <a href={client.url} {...outside} className="transition-opacity duration-300 hover:opacity-70">{subscribers(client)}</a>}
                  {made && <span>{t.creators.made(formatWhole(made, language))}</span>}
                </p>
              </div>
            </header>

            {groups.length > 1 && <div {...lands('creator-heading', { color: onPanel })}>{heading(groups[0], true)}</div>}
            <ul>{card(groups[0].videos[0], 0)}</ul>
          </div>
        </div>

        <div className="container-site grid gap-20 pt-9 md:gap-28 md:pt-12">
          {groups.map((group, g) => (
            <div key={group.channel.name}>
              {g > 0 && heading(group)}
              {/* Reszta po dwie w rzędzie, a gdy są tylko trzy – wszystkie w jednym */}
              <ul className={cn("grid gap-x-6 gap-y-9 md:gap-y-12", group.videos.length === 4 ? "md:grid-cols-3 md:gap-x-5" : "md:grid-cols-2")}>
                {group.videos.map((video, i) => (g || i) ? card(video, i) : null)}
              </ul>
              <div className="mt-14 md:mt-20">
                <Gallery items={group.more} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {quote && (
        <div className="container-site pb-20 md:pb-28">
          <Quote text={quote[language]} name={client.name} />
        </div>
      )}

      <Section className="pb-10 md:pb-12">
        <nav aria-label={t.creators.more} className="container-site">
          <ul className="flex justify-center gap-4 pt-10 [--k:0.31] max-[359px]:[--k:0.26] sm:gap-8 sm:pt-14 sm:[--k:0.52] md:gap-12 md:pt-16 md:[--k:0.58] lg:gap-20 lg:pt-20 lg:[--k:0.72]">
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
