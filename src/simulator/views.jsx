import React, { useEffect, useRef, useState } from 'react';
import { Menu, Search } from 'lucide-react';
import { SIZES } from './data';

// Uproszczone widoki YouTube. Wymiary i odstępy zmierzone na stronie YouTube 24.12.2026; bez jej logo i ikon,
// bo to symulacja, a nie zrzut ekranu.

const text = 'text-[color:var(--u-text)]';
const meta = 'text-[color:var(--u-meta)]';
const fill = 'bg-[color:var(--u-fill)]';

const Thumb = ({ item, radius = 12 }) => (
  <span className="relative block aspect-video overflow-hidden bg-black" style={{ borderRadius: radius }}>
    {/* Obrazek w innych proporcjach dostaje czarne pasy, nic nie jest przycinane */}
    <img src={item.src} alt="" draggable={false} className={`h-full w-full ${item.mine ? 'object-contain' : 'object-cover'}`} />
    <span className="absolute bottom-2 right-2 rounded-[4px] bg-black/70 px-1 text-[12px] font-medium leading-[18px] text-white">{item.time}</span>
  </span>
);

const Avatar = ({ item, size }) =>
  item.avatar ? (
    <img src={item.avatar} alt="" referrerPolicy="no-referrer" className="shrink-0 rounded-full object-cover" style={{ width: size, height: size }} />
  ) : (
    <span className="grid shrink-0 place-items-center rounded-full bg-signal font-bold text-signal-on" style={{ width: size, height: size, fontSize: size * 0.45 }}>
      {item.channel.trim().charAt(0).toUpperCase()}
    </span>
  );

const TopBar = () => (
  <div className="flex h-14 items-center gap-4 px-6">
    <Menu size={20} strokeWidth={1.6} className={text} />
    <span className={`h-5 w-20 rounded-full ${fill}`} />
    <span className={`mx-auto flex h-10 w-[46%] max-w-[600px] items-center justify-end rounded-full pr-4 ${fill}`}>
      <Search size={18} strokeWidth={1.8} className={meta} />
    </span>
    <span className={`h-8 w-8 rounded-full ${fill}`} />
  </div>
);

// Widok komputerowy: na wąskim ekranie pomniejszony w całości, żeby proporcje się zgadzały
const Desktop = ({ min = 940, children }) => {
  const ref = useRef(null);
  const [width, setWidth] = useState(min);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const zoom = Math.min(1, width / min);
  return (
    <div ref={ref} className="overflow-hidden">
      <div style={{ width: width / zoom, height: zoom === 1 ? 760 : undefined, maxHeight: 760, zoom }} className="overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export const Home = ({ items }) => (
  <Desktop>
    <TopBar />
    <div className="grid grid-cols-3 gap-x-4 gap-y-8 px-6 pt-4">
      {items(9, 6).map((item) => (
        <div key={item.key} data-mine={item.mine}>
          <Thumb item={item} />
          <div className="mt-3 flex gap-3">
            <Avatar item={item} size={36} />
            <div className="min-w-0">
              <p className={`line-clamp-2 text-[16px] font-medium leading-[22px] ${text}`}>{item.title}</p>
              <p className={`mt-1 truncate text-[14px] leading-5 ${meta}`}>{item.channel}</p>
              <p className={`truncate text-[14px] leading-5 ${meta}`}>{item.meta}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </Desktop>
);

export const SearchResults = ({ items }) => (
  <Desktop>
    <TopBar />
    <div className="grid gap-4 px-6 pt-4">
      {items(5, 4).map((item) => (
        <div key={item.key} data-mine={item.mine} className="flex gap-4">
          <span className="block w-[311px] shrink-0"><Thumb item={item} /></span>
          <div className="min-w-0 max-w-[560px] flex-1">
            <p className={`line-clamp-2 text-[18px] leading-[26px] ${text}`}>{item.title}</p>
            <p className={`text-[12px] leading-[18px] ${meta}`}>{item.meta}</p>
            <p className={`flex items-center gap-2 py-3 text-[12px] leading-[18px] ${meta}`}><Avatar item={item} size={24} />{item.channel}</p>
            <span className={`block h-2.5 w-4/5 rounded-full ${fill}`} />
          </div>
        </div>
      ))}
    </div>
  </Desktop>
);

export const Related = ({ items }) => (
  <Desktop>
    <TopBar />
    <div className="flex gap-6 px-6 pt-3">
      <div className="min-w-0 flex-1">
        <span className="grid aspect-video place-items-center rounded-xl bg-black">
          <span className="ml-2 border-y-[16px] border-l-[26px] border-y-transparent border-l-white/80" />
        </span>
        <span className={`mt-4 block h-5 w-4/5 rounded-full ${fill}`} />
        <span className="mt-4 flex items-center gap-3">
          <span className={`h-10 w-10 rounded-full ${fill}`} />
          <span className={`h-3 w-32 rounded-full ${fill}`} />
          <span className={`ml-auto h-9 w-52 rounded-full ${fill}`} />
        </span>
        <span className={`mt-4 block h-24 rounded-xl ${fill}`} />
      </div>
      <div className="grid w-[367px] shrink-0 content-start gap-2">
        {items(6, 5).map((item) => (
          <div key={item.key} data-mine={item.mine} className="flex gap-3">
            <span className="block w-[230px] shrink-0"><Thumb item={item} /></span>
            <div className="min-w-0 flex-1">
              <p className={`line-clamp-3 text-[14px] font-medium leading-5 ${text}`}>{item.title}</p>
              <p className={`mt-1 truncate text-[12px] leading-[18px] ${meta}`}>{item.channel}</p>
              <p className={`line-clamp-2 text-[12px] leading-[18px] ${meta}`}>{item.meta}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </Desktop>
);

const Phone = ({ children }) => (
  <div className="mx-auto h-[700px] w-full max-w-[390px] overflow-hidden md:h-[720px] md:rounded-[38px] md:shadow-[0_0_0_8px_#2b2724,0_24px_50px_-20px_rgb(0_0_0/0.5)]" style={{ background: 'var(--u-bg)' }}>
    <div className="flex h-12 items-center justify-between px-4">
      <span className={`h-4 w-16 rounded-full ${fill}`} />
      <Search size={20} strokeWidth={1.8} className={text} />
    </div>
    {children}
  </div>
);

export const Mobile = ({ items }) => (
  <div className="flex flex-wrap items-start justify-center gap-x-14 gap-y-6 md:px-4 md:py-8">
    <div className="w-full max-w-[390px]">
      <Phone>
        {items(3, 2).map((item) => (
          <div key={item.key} data-mine={item.mine} className="pb-6">
            <Thumb item={item} radius={0} />
            <div className="flex gap-3 px-3 pt-3">
              <Avatar item={item} size={40} />
              <div className="min-w-0">
                <p className={`line-clamp-2 text-[14px] leading-[17.5px] ${text}`}>{item.title}</p>
                <p className={`mt-1 truncate text-[12px] leading-4 ${meta}`}>{item.channel}, {item.meta}</p>
              </div>
            </div>
          </div>
        ))}
      </Phone>
    </div>
    <div className="w-full max-w-[390px]">
      <Phone>
        <div className="grid grid-cols-2 gap-x-2 gap-y-7 px-4 pt-2">
          {items(8, 6).map((item) => (
            <div key={item.key} data-mine={item.mine}>
              <Thumb item={item} radius={8} />
              <p className={`mt-2 line-clamp-2 text-[14px] font-medium leading-5 ${text}`}>{item.title}</p>
              <p className={`mt-1 truncate text-[12px] leading-[18px] ${meta}`}>{item.channel}</p>
              <p className={`truncate text-[12px] leading-[18px] ${meta}`}>{item.meta}</p>
            </div>
          ))}
        </div>
      </Phone>
    </div>
  </div>
);

export const Sizes = ({ mine, t }) => (
  <div className="flex flex-wrap items-end justify-center gap-x-8 gap-y-9 px-3 py-6 md:px-8 md:py-8">
    {SIZES.map(({ key, width }) => (
      <figure key={key} style={{ width }} className={`max-w-full ${width > 400 ? 'max-sm:hidden' : ''}`}>
        <Thumb item={mine} />
        <figcaption className={`mt-3 text-[13px] leading-[18px] ${meta}`}>
          <span className={`font-semibold ${text}`}>{width} px</span> {t.sizes[key]}
        </figcaption>
      </figure>
    ))}
  </div>
);
