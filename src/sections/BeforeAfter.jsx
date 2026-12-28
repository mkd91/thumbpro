import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Section, SectionTitle, cn } from '../components/UI';
import { beforeAfter } from '../data/data';
import { useLanguage } from '../context/LanguageContext';
import { beforeAfterImage } from '../lib/images';
import { clamp, prefersReducedMotion } from '../lib/motion';

const MIDDLE = 50;
const START = 86; // stąd linia rusza za pierwszym razem: najpierw widać prawie całe "antes"

// Linia (0–100%) jedzie do celu jak na sprężynie: miękko rusza i miękko staje. `speed`: duże za palcem, małe przy samodzielnym ruchu.
const createLine = (draw) => {
  let x = MIDDLE;
  let target = MIDDLE;
  let velocity = 0;
  let speed = 1;
  let last = 0;
  let frame = 0;

  const step = (now) => {
    const dt = (now - last) / 1000;
    const offset = x - target;
    const pull = (velocity + speed * offset) * dt;
    const damping = Math.exp(-speed * dt);
    last = now;
    x = target + (offset + pull) * damping;
    velocity = (velocity - speed * pull) * damping;
    const done = Math.abs(target - x) < 0.05 && Math.abs(velocity) < 0.5;
    if (done) {
      x = target;
      velocity = 0;
    }
    draw(x);
    frame = done ? 0 : requestAnimationFrame(step);
  };
  const jump = (to) => draw((x = target = to));

  return {
    jump,
    glide: (to, nextSpeed) => {
      if (prefersReducedMotion()) return jump(clamp(to, 0, 100));
      target = clamp(to, 0, 100);
      speed = nextSpeed;
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    },
    target: () => target,
    stop: () => {
      cancelAnimationFrame(frame);
      frame = 0;
    },
  };
};

const Label = ({ className, children }) => (
  <span aria-hidden="true" className={cn("absolute bottom-3 rounded-[8px] bg-white/90 px-2.5 py-1 text-[13px] font-medium leading-5 text-night md:bottom-5 md:px-3 md:py-1.5 md:text-[14px]", className)}>
    {children}
  </span>
);

// `together` – pierwsza para: oba obrazki pokazują się w tej samej klatce, inaczej "después" mignęłoby samo
const Picture = ({ name, alt, together }) => (
  <img {...beforeAfterImage(name)} sizes="(min-width: 1200px) 1136px, 92vw" alt={alt} loading="lazy" decoding={together ? 'sync' : 'async'} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
);

// Część kadru po jednej stronie linii. Ramka jedzie z linią, a jej zawartość w przeciwną stronę, więc stoi w miejscu.
// Ruszają się tylko gotowe warstwy, bez rysowania obrazków od nowa (tak jak byłoby przy clip-path).
const Side = ({ before, idle, children }) => {
  const layer = cn("absolute inset-0", !idle && "will-change-transform");
  return (
    <div className={cn(layer, "overflow-hidden", before ? "[transform:translateX(calc(var(--x)-100%))]" : "[transform:translateX(var(--x))]")}>
      <div className={cn(layer, before ? "[transform:translateX(calc(100%-var(--x)))]" : "[transform:translateX(calc(0%-var(--x)))]")}>{children}</div>
    </div>
  );
};

// Suwak "antes / después": ten sam kadr przed i po. Pozycja linii jest w zmiennej --x, więc jej ruch nie renderuje Reacta.
const BeforeAfter = () => {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const frameRef = useRef(null);
  const handleRef = useRef(null);
  const line = useRef(null);
  const drag = useRef(null);
  const pairsRef = useRef(null);
  const wanted = useRef(0);

  useEffect(() => {
    const frame = frameRef.current;
    const handle = handleRef.current;
    const l = createLine((x) => {
      frame.style.setProperty('--x', `${x.toFixed(2)}%`);
      if (handle.ariaValueNow !== `${Math.round(x)}`) handle.ariaValueNow = `${Math.round(x)}`;
    });
    line.current = l;
    if (prefersReducedMotion() || frame.getBoundingClientRect().top < window.innerHeight) return l.stop;

    // Za pierwszym razem linia sama odsłania gotową miniaturę (gdy blok już wjechał na ekran)
    l.jump(START);
    let timer;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = setTimeout(() => l.target() === START && l.glide(MIDDLE, 3.6), 450);
      },
      { threshold: 0.6 }
    );
    observer.observe(frame);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      l.stop();
    };
  }, []);

  const follow = (e, speed) => {
    const r = frameRef.current.getBoundingClientRect();
    line.current.glide(((e.clientX - r.left) / r.width) * 100, speed);
  };

  // Mysz przesuwa linię od razu. Palec dopiero, gdy jedzie w bok (w pionie przewija się strona) albo po dotknięciu.
  const onPointerDown = (e) => {
    if (e.button) return;
    const mouse = e.pointerType === 'mouse';
    drag.current = { x: e.clientX, moving: mouse };
    if (!mouse) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    follow(e, 26);
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d) return;
    if (!d.moving) {
      if (Math.abs(e.clientX - d.x) < 5) return;
      d.moving = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    follow(e, 70);
  };
  const onPointerUp = (e) => {
    if (drag.current && !drag.current.moving) follow(e, 18);
    drag.current = null;
  };
  const onPointerCancel = () => (drag.current = null);

  const onKeyDown = (e) => {
    const x = line.current.target();
    const next = { ArrowLeft: x - 5, ArrowDown: x - 5, ArrowRight: x + 5, ArrowUp: x + 5, Home: 0, End: 100 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    line.current.glide(next, 26);
  };

  // Nowa para pokazuje się dopiero z gotowymi obrazkami, żeby nie mignęło puste tło
  const choose = async (index) => {
    wanted.current = index;
    await Promise.allSettled([...pairsRef.current.children[index].querySelectorAll('img')].map((image) => image.decode()));
    if (wanted.current !== index) return;
    setActive(index);
    line.current.glide(MIDDLE, 8);
  };

  return (
    <Section id="antes-y-despues">
      <div className="container-site">
        <SectionTitle>{t.beforeAfter.title}</SectionTitle>

        <div>
          <div
            ref={frameRef}
            data-reveal
            style={{ '--dy': '48px', '--ds': 0.95 }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerCancel}
            // Na niskim ekranie węższy, żeby cały kadr mieścił się naraz
            className="relative mx-auto aspect-video w-full max-w-[calc((100svh-150px)*16/9)] cursor-ew-resize touch-pan-y select-none rounded-[14px] [--x:50%] md:rounded-[20px]"
          >
            <div className="absolute inset-0 overflow-hidden rounded-[inherit] bg-ink-800">
              <div ref={pairsRef}>
                {beforeAfter.map((name, i) => (
                  // Poprzednia para znika dopiero, gdy nowa całkiem ją zakryje
                  <div key={name} aria-hidden={i !== active} className={cn("absolute inset-0 transition-opacity", i === active ? "z-[1] duration-300" : "opacity-0 delay-300 duration-0")}>
                    <Picture name={`${name}-despues`} alt={t.beforeAfter.after} together={!i} />
                    <Side before idle={i !== active}><Picture name={`${name}-antes`} alt={t.beforeAfter.before} together={!i} /></Side>
                  </div>
                ))}
              </div>
              {/* Podpisy: linia zasłania je razem z ich stroną */}
              <div className="absolute inset-0 z-[2]">
                <Side><Label className="right-3 md:right-5">{t.beforeAfter.after}</Label></Side>
                <Side before><Label className="left-3 md:left-5">{t.beforeAfter.before}</Label></Side>
                <span aria-hidden="true" className="absolute inset-0 will-change-transform [transform:translateX(var(--x))]">
                  <span className="absolute inset-y-0 -left-px w-0.5 bg-white" />
                </span>
              </div>
            </div>
            {/* Uchwyt może wystawać poza kadr, ale jego ruchoma ramka nie może poszerzać strony w telefonie */}
            <span className="pointer-events-none absolute -inset-x-5 inset-y-0 z-[3] overflow-hidden md:-inset-x-7">
              <span className="absolute inset-x-5 inset-y-0 will-change-transform [transform:translateX(var(--x))] md:inset-x-7">
                <span
                  ref={handleRef}
                  role="slider"
                  tabIndex={0}
                  aria-label={t.beforeAfter.title}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={MIDDLE}
                  onKeyDown={onKeyDown}
                  className="pointer-events-auto absolute left-0 top-1/2 -ml-[21px] -mt-[21px] flex h-[42px] w-[42px] items-center justify-center rounded-full bg-white text-night shadow-[0_2px_10px_rgb(13_20_37/0.3)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white md:-ml-6 md:-mt-6 md:h-12 md:w-12"
                >
                  <ChevronLeft strokeWidth={2.6} className="-mr-1 h-[18px] w-[18px] md:h-5 md:w-5" />
                  <ChevronRight strokeWidth={2.6} className="-ml-1 h-[18px] w-[18px] md:h-5 md:w-5" />
                </span>
              </span>
            </span>
          </div>

          <ul className="mt-4 flex justify-center gap-2.5 md:mt-6 md:gap-4">
            {beforeAfter.map((name, i) => (
              <li key={name} data-reveal style={{ '--dy': '20px' }}>
                <button
                  type="button"
                  onClick={() => choose(i)}
                  aria-label={t.beforeAfter.example(i + 1)}
                  aria-pressed={i === active}
                  className={cn(
                    "block w-[25vw] max-w-[168px] overflow-hidden rounded-[10px] transition-[opacity,transform] duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal md:rounded-[12px]",
                    i !== active && "opacity-40 hover:opacity-90"
                  )}
                >
                  <img src={`/antes-despues/${name}-despues-320.webp`} alt="" loading="lazy" draggable={false} className="aspect-video w-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
};

export default BeforeAfter;
