import React from 'react';
import { Section, SectionTitle, ViewsPill, Words, cn } from '../components/UI';
import { channels } from '../data/data';
import { games } from '../data/games';
import { useLanguage } from '../context/LanguageContext';
import { videoImage } from '../lib/images';
import { formatSubscribers, formatViews } from '../lib/number';
import { useYouTubeStats } from '../lib/youtube';

const sum = (numbers) => numbers.reduce((a, b) => a + b, 0);

// Miniatura, tytuł i wyświetlenia. Całość prowadzi do filmu.
const Video = ({ video, views, big, sizes }) => (
  <a
    href={`https://www.youtube.com/watch?v=${video.videoId}`}
    target="_blank"
    rel="noopener noreferrer"
    className="group block rounded-[18px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal"
  >
    <span className={cn("block overflow-hidden bg-ink-800", big ? "rounded-[18px]" : "rounded-[14px]")}>
      <img
        {...videoImage(video)}
        sizes={sizes}
        alt=""
        loading="lazy"
        className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
    </span>
    <span className={cn("flex flex-col items-start gap-2.5 px-1 pt-3", big && "sm:flex-row sm:justify-between sm:gap-4 sm:pt-4")}>
      <span
        className={cn(
          "line-clamp-2 font-medium leading-snug text-paper transition-colors duration-300 group-hover:text-signal-ink",
          big ? "text-[15px] sm:pt-1 md:text-base" : "text-[13px] md:text-sm"
        )}
      >
        {video.title}
      </span>
      <ViewsPill>{views}</ViewsPill>
    </span>
  </a>
);

// Karta kanału: kto to, ile wyświetleń mają razem te filmy i same miniatury.
// `wide` – duża miniatura po lewej, dwie mniejsze po prawej; inaczej dwie mniejsze pod spodem.
const ChannelCase = ({ channel, wide, showGame, as = 'h3', className }) => {
  const Heading = as;
  const { language, t } = useLanguage();
  const live = useYouTubeStats();
  // Na najwęższych telefonach zostaje sama liczba
  const withLabel = (views) => (
    <>
      {formatViews(views, language)}
      <span className="whitespace-pre max-[359px]:sr-only"> {t.results.views(views)}</span>
    </>
  );

  return (
    <article data-reveal className={cn("card flex flex-col p-3 pb-5 md:p-5 md:pb-6", className)}>
      <header className="flex flex-wrap items-center gap-x-3 gap-y-3 px-1 pb-4 pt-1 sm:flex-nowrap md:gap-x-4 md:pb-5 md:pt-0">
        <a href={channel.url} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden="true" className="shrink-0">
          <img src={channel.avatar} alt="" referrerPolicy="no-referrer" className="h-11 w-11 rounded-full object-cover md:h-[52px] md:w-[52px]" />
        </a>
        <div className="min-w-0 flex-1 max-sm:basis-[calc(100%-56px)]">
          <Heading className="text-[17px] font-semibold leading-tight tracking-[-0.015em] text-paper md:text-[19px]">
            <a href={channel.url} target="_blank" rel="noopener noreferrer" className="transition-colors duration-300 hover:text-signal-ink">
              {channel.name}
            </a>
          </Heading>
          <p className={cn("mt-1 flex flex-wrap gap-x-3 text-[13px] text-paper-dim md:text-sm", !wide && "lg:max-xl:flex-col")}>
            {showGame && <span className="font-medium text-paper">{games[channel.game].name[language]}</span>}
            <span>
              {formatSubscribers(live.subscribers(channel), language)} {t.results.subscribers}
            </span>
          </p>
        </div>
        <ViewsPill solid className="max-sm:ml-14">{withLabel(sum(channel.videos.map(live.views)))}</ViewsPill>
      </header>

      <ul className={cn("grid flex-1 grid-cols-2 content-between gap-x-3 gap-y-5 md:gap-x-5", wide && "lg:grid-cols-[2.9fr_1fr] lg:gap-y-4")}>
        {channel.videos.map((video, i) => (
          <li
            key={video.videoId}
            className={cn(i === 0 && "col-span-2", wide && (i === 0 ? "lg:col-span-1 lg:row-span-2" : i === 2 && "lg:self-end"))}
          >
            <Video
              video={video}
              views={withLabel(live.views(video))}
              big={i === 0}
              sizes={
                i === 0
                  ? wide ? "(min-width: 1200px) 800px, (min-width: 1024px) 66vw, 92vw" : "(min-width: 1200px) 520px, (min-width: 1024px) 46vw, 92vw"
                  : wide ? "(min-width: 1200px) 280px, (min-width: 1024px) 23vw, 46vw" : "(min-width: 1200px) 250px, (min-width: 1024px) 22vw, 46vw"
              }
            />
          </li>
        ))}
      </ul>
    </article>
  );
};

// Strona główna: wszystkie kanały. Strona gry: tylko jej kanał, z cytatem klienta.
const Cases = ({ game }) => {
  const { language, t } = useLanguage();
  const live = useYouTubeStats();

  if (game) {
    const channel = channels.find((c) => c.game === game);
    return (
      <Section id="casos" className="pb-0 md:pb-0">
        <div className="container-site">
          <ChannelCase channel={channel} wide as="h2" />
          <figure className="mx-auto mt-14 max-w-3xl text-center md:mt-20">
            <blockquote data-reveal="words" className="title text-[clamp(1.5rem,3vw,2.25rem)] text-paper">
              <Words text={`“${channel.quote[language]}”`} />
            </blockquote>
            <figcaption data-reveal style={{ '--d': '500ms' }} className="mt-5 text-paper-dim">{channel.name}</figcaption>
          </figure>
        </div>
      </Section>
    );
  }

  const videos = channels.flatMap((c) => c.videos);
  return (
    <Section id="casos">
      <div className="container-site">
        <SectionTitle>{t.results.title(videos.length, formatViews(sum(videos.map(live.views)), language))}</SectionTitle>
        <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
          {channels.map((channel, i) => (
            // Pierwszy kanał na całą szerokość, dwa kanały Tonikiego obok siebie
            <ChannelCase key={channel.id} channel={channel} wide={i === 0} showGame className={i === 0 ? "lg:col-span-2" : undefined} />
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Cases;
