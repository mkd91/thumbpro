import React, { useEffect, useRef, useState } from 'react';
import { ViewsPill, Words, cn } from '../components/UI';
import { homeWall, spotlight } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { useMediaQuery } from '../lib/media';
import { easeOut } from '../lib/motion';
import { formatCount, formatViews, parseCount } from '../lib/number';
import { small, videoImage } from '../lib/images';
import { useYouTubeStats } from '../lib/youtube';

// Miniatury "konkurencji" w udawanym feedzie
const feedPool = homeWall.map(small);

const HOLD = 4600;       // ms, przez które świeci jedna miniatura
const COUNT = [420, 900]; // ms od startu: kiedy licznik wyświetleń rusza i ile trwa
// Miejsca wyróżnionych miniatur w feedzie (numer kafelka), na komputerze i w telefonie. Pierwsza jest pośrodku.
const SLOTS = { 5: [7, 3, 5, 9, 1], 3: [4, 2, 3, 5, 0] };
const ROWS = 3;

const FeedCard = ({ src, slot, slotRef }) => (
  <div className="min-w-0">
    {/* Miejsce wyróżnionej miniatury jest puste – leży nad nim osobny, duży obrazek */}
    {slot ? (
      <div ref={slotRef} className="aspect-video w-full" />
    ) : (
      <img src={src} alt="" loading="lazy" className="feed-thumb aspect-video w-full rounded-[6px] object-cover md:rounded-xl" />
    )}
    <div className="mt-2 flex gap-2 md:mt-3 md:gap-3">
      <span className="h-4 w-4 shrink-0 rounded-full bg-paper/[0.07] md:h-8 md:w-8" />
      <span className="flex-1 space-y-1 pt-0.5 md:space-y-2 md:pt-1">
        <span className="block h-1 w-11/12 rounded-full bg-paper/[0.07] md:h-2.5" />
        <span className="block h-1 w-7/12 rounded-full bg-paper/[0.07] md:h-2.5" />
      </span>
    </div>
  </div>
);

// Ciemny feed, w którym po kolei zapala się jedna miniatura: rośnie na środek, pokazuje wyświetlenia i wraca na swoje miejsce.
// Nie zależy od przewijania, więc strona się na nim nie zatrzymuje. Ruszają się tylko transform i opacity (style: .feed w index.css).
const Feed = () => {
  const { language, t } = useLanguage();
  const live = useYouTubeStats();
  const cols = useMediaQuery('(min-width: 768px)', true) ? 5 : 3;
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const [{ active, previous }, setSpot] = useState({ active: 0, previous: null }); // active: null – wszystkie są w feedzie
  const [visible, setVisible] = useState(false);
  const [held, setHeld] = useState(false);   // mysz na miniaturze: czeka
  const [chosen, setChosen] = useState(false); // gość sam wybrał: już się nie zmienia

  const stageRef = useRef(null);
  const slotRefs = useRef([]);
  const spotRefs = useRef([]);
  const countRefs = useRef([]);

  const show = (index) => setSpot(({ active: current }) => ({ active: index, previous: current }));

  // Skąd leci każda miniatura: z kafelka w feedzie na środek. Obrazek ma od razu docelowy rozmiar, więc powiększony jest ostry.
  useEffect(() => {
    const stage = stageRef.current;
    const measure = () => {
      const s = stage.getBoundingClientRect();
      const k = s.width / stage.offsetWidth || 1; // blok może być właśnie pomniejszony (.opens w index.css)
      spotRefs.current.forEach((spot, i) => {
        const slot = slotRefs.current[i].getBoundingClientRect();
        const width = spot.offsetWidth;
        const x = (slot.left - s.left + slot.width / 2) / k - (spot.offsetLeft + width / 2);
        const y = (slot.top - s.top + slot.height / 2) / k - (spot.offsetTop + spot.offsetHeight / 2);
        spot.style.setProperty('--x', `${x.toFixed(1)}px`);
        spot.style.setProperty('--y', `${y.toFixed(1)}px`);
        spot.style.setProperty('--s', (slot.width / k / width).toFixed(4));
      });
    };
    measure();
    const frame = requestAnimationFrame(() => (stage.dataset.ready = '')); // dopiero teraz ruch jest płynny
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      delete stage.dataset.ready;
    };
  }, [cols]);

  // Pierwsza zapala się, gdy feed wjedzie na ekran. Poza ekranem nic się nie dzieje.
  useEffect(() => {
    if (reduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const near = entry.intersectionRatio > 0.3;
        setVisible(near);
        if (near) setSpot((spot) => (spot.active === null ? { active: 0, previous: null } : spot));
        else if (!entry.isIntersecting && entry.boundingClientRect.top > 0) setSpot({ active: null, previous: null });
      },
      { threshold: [0, 0.31] }
    );
    observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, [reduced]);

  // Licznik wyświetleń dobija od zera, gdy miniatura rośnie
  const views = spotlight.map((video) => formatViews(live.views(video), language));
  const value = views[active];
  useEffect(() => {
    const el = countRefs.current[active];
    const parsed = value && parseCount(value);
    if (!el || !parsed || reduced || !visible) return;
    let frame;
    const start = performance.now() + COUNT[0];
    const tick = (now) => {
      const p = Math.max(0, Math.min(1, (now - start) / COUNT[1]));
      el.textContent = formatCount(parsed, easeOut(p));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    tick(performance.now());
    return () => {
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `visible` tylko sprawdzamy: powrót na ekran nie liczy od nowa
  }, [active, value, reduced]);

  const slots = SLOTS[cols];
  // Od dziewiątej, bo pierwsze widać już w nagłówku i w portfolio
  const cards = Array.from({ length: cols * ROWS }, (_, i) => feedPool[(i + 9) % feedPool.length]);
  const running = visible && !held && !chosen && !reduced;

  return (
    <section data-theme="dark" className="panel panel-feed opens mt-10 md:mt-14">
      <div ref={stageRef} data-lit={active !== null || undefined} className="feed relative overflow-hidden">
        <div aria-hidden="true" className="feed-wall absolute left-1/2 grid w-[106%] -translate-x-1/2 grid-cols-3 gap-x-2 gap-y-3 md:grid-cols-5 md:gap-x-5 md:gap-y-7">
          {cards.map((src, i) => {
            const spot = slots.indexOf(i);
            return <FeedCard key={i} src={src} slot={spot >= 0} slotRef={(el) => spot >= 0 && (slotRefs.current[spot] = el)} />;
          })}
        </div>
        <span aria-hidden="true" className="feed-veil pointer-events-none absolute inset-0" />

        <h2 data-reveal="words" className="title relative z-[4] mx-auto max-w-[24ch] px-3 pt-[52px] text-center text-[min(6.2vw,2.25rem)] md:max-w-[34ch] md:px-5 md:pt-[72px] md:text-[clamp(1.75rem,3.1vw,2.5rem)]">
          <Words text={t.feed.title} />
        </h2>

        {spotlight.map((video, i) => {
          const on = i === active;
          return (
            <a
              key={video.videoId}
              ref={(el) => (spotRefs.current[i] = el)}
              href={`https://www.youtube.com/watch?v=${video.videoId}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={video.title}
              aria-hidden={!on || undefined}
              tabIndex={on ? undefined : -1}
              data-spot={on ? 'on' : i === previous ? 'back' : 'off'}
              onClick={(e) => {
                if (on) return;
                e.preventDefault(); // przygaszona najpierw się zapala
                setChosen(true);
                show(i);
              }}
              onPointerEnter={(e) => e.pointerType === 'mouse' && on && setHeld(true)}
              onPointerLeave={() => setHeld(false)}
              className="feed-spot block aspect-video overflow-hidden rounded-[12px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-signal md:rounded-[18px]"
            >
              <img {...videoImage(video)} sizes="(min-width: 1600px) 1160px, (min-width: 768px) 940px, 92vw" alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </a>
          );
        })}

        <div className="feed-foot absolute z-[4]">
          <div className="relative h-[52px] md:h-14">
            {spotlight.map((video, i) => (
              <div key={video.videoId} aria-hidden={i !== active || undefined} data-on={i === active || undefined} className="feed-caption absolute inset-0 flex items-center gap-3 md:gap-4">
                <img src={video.avatar} alt="" referrerPolicy="no-referrer" className="h-10 w-10 shrink-0 rounded-full object-cover md:h-12 md:w-12" />
                <p className="min-w-0 flex-1 text-left leading-snug">
                  <span className="line-clamp-2 text-[14px] font-semibold text-paper md:line-clamp-1 md:text-lg">{video.title}</span>
                  <span className="mt-0.5 hidden truncate text-[15px] text-paper-dim md:block">{video.channel}</span>
                </p>
                <ViewsPill large>
                  <span ref={(el) => (countRefs.current[i] = el)}>{views[i]}</span> {t.results.views(live.views(video))}
                </ViewsPill>
              </div>
            ))}
          </div>

          <ul className="mt-5 flex justify-center gap-1.5 md:mt-7">
            {spotlight.map((video, i) => (
              <li key={video.videoId}>
                <button
                  type="button"
                  aria-label={video.title}
                  aria-pressed={i === active}
                  onClick={() => {
                    setChosen(true);
                    if (i !== active) show(i);
                  }}
                  className="group block px-0.5 py-2.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-signal"
                >
                  <span className="block h-1 w-9 overflow-hidden rounded-full bg-paper/20 transition-colors duration-300 group-hover:bg-paper/35 md:w-12">
                    {i === active && (
                      <span
                        className={cn("feed-bar block h-full rounded-full bg-paper", (chosen || reduced) && "!animate-none")}
                        style={{ animationDuration: `${HOLD}ms`, animationPlayState: running ? 'running' : 'paused' }}
                        onAnimationEnd={() => show((i + 1) % spotlight.length)}
                      />
                    )}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Feed;
