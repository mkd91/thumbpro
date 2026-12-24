import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ImagePlus, Moon, Shuffle, Sun, Timer, TriangleAlert, X } from 'lucide-react';
import { cn } from '../components/UI';
import { channels, clients, featuredCase } from '../data/data';
import { GAMES, games } from '../data/games';
import { simulator } from '../data/simulator';
import { useLanguage } from '../context/LanguageContext';
import { formatViews } from '../lib/number';
import { LIMITS, NEIGHBOURS, THEMES } from './data';
import { loadSettings, readImage, saveSettings, takeFiles } from './files';
import { Home, Mobile, Related, SearchResults, Sizes } from './views';

const VIEWS = { home: Home, mobile: Mobile, search: SearchResults, related: Related, sizes: Sizes };
const LETTERS = ['A', 'B', 'C'];
const GROUPS = GAMES.filter((game) => NEIGHBOURS[game]);
const CHANNELS = {
  black: { name: clients[0].name, avatar: clients[0].image },
  toniki: { name: clients[1].name, avatar: clients[1].image },
  starwraith: { name: clients[2].name, avatar: clients[2].image },
  rivals: { name: channels[2].name, avatar: channels[2].avatar },
};

// Prosty generator: ten sam numer daje zawsze ten sam układ
const random = (seed) => {
  let state = seed + 1;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
};
const shuffled = (list, seed) => {
  const next = random(seed * 7919);
  return list
    .map((item) => [next(), item])
    .sort((a, b) => a[0] - b[0])
    .map(([, item]) => item);
};

const useFiles = () => {
  const [versions, setVersions] = useState([]);
  const [active, setActive] = useState(0);
  const [broken, setBroken] = useState(false);
  const list = useRef(versions);

  const update = useCallback((next, index) => {
    list.current.filter((old) => !next.includes(old)).forEach(({ url }) => URL.revokeObjectURL(url));
    list.current = next;
    setVersions(next);
    setActive(Math.max(0, Math.min(index, next.length - 1)));
  }, []);

  // Nowe pliki trafiają na wolne miejsca, a gdy ich brak, zastępują wskazaną wersję
  const add = useCallback(
    async (files, slot = list.current.length) => {
      const images = (await Promise.all([...files].slice(0, LETTERS.length).map(readImage))).filter(Boolean);
      setBroken(images.length === 0);
      if (images.length === 0) return;
      const next = [...list.current];
      let index = Math.min(slot, LETTERS.length - 1);
      images.forEach((image) => {
        next[index] = image;
        index = Math.min(index + 1, LETTERS.length - 1);
      });
      update(next.filter(Boolean), Math.min(slot, LETTERS.length - 1));
    },
    [update]
  );
  const remove = useCallback((index) => update(list.current.filter((_, i) => i !== index), index), [update]);

  useEffect(() => () => list.current.forEach(({ url }) => URL.revokeObjectURL(url)), []);

  return { versions, active, setActive, add, remove, broken };
};

const warningFor = ({ width, height, bytes }, t) => {
  if (Math.abs(width / height - 16 / 9) > 0.02) return t.warnings.ratio;
  if (width < LIMITS.minWidth) return t.warnings.small;
  if (bytes > LIMITS.bytes) return t.warnings.heavy;
  if (bytes > LIMITS.mobileBytes) return t.warnings.mobile;
  return null;
};

const weight = (bytes, language) =>
  `${(bytes / 1024 ** 2).toLocaleString(language, { maximumFractionDigits: 1, minimumFractionDigits: 1 })}\u00a0MB`;

const field =
  "w-full rounded-[12px] border border-transparent bg-ink-800 px-3.5 py-2.5 text-[15px] text-paper outline-none transition duration-300 placeholder:text-paper-mute focus:border-signal/60 focus:bg-ink-900 focus:shadow-[0_0_0_4px_rgb(var(--signal)/0.12)]";
const focusRing = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal";

const Toggle = ({ on, onClick, icon: Icon, label, children }) => (
  <button
    type="button"
    aria-pressed={on}
    aria-label={label}
    title={label}
    onClick={onClick}
    className={cn(
      "flex h-10 items-center justify-center gap-2 whitespace-nowrap rounded-[12px] px-3 text-[14px] font-medium transition-colors duration-300",
      focusRing,
      on ? "bg-paper text-ink-900" : "bg-ink-800 text-paper hover:bg-ink-700"
    )}
  >
    {Icon && <Icon size={16} />}
    {children}
  </button>
);

const Simulator = () => {
  const { language } = useLanguage();
  const t = simulator[language];
  const { versions, active, setActive, add, remove, broken } = useFiles();
  const [saved] = useState(loadSettings);
  const [title, setTitle] = useState(saved.title ?? '');
  const [channel, setChannel] = useState(saved.channel ?? '');
  const [group, setGroup] = useState(saved.group ?? 'mix');
  const [dark, setDark] = useState(saved.dark ?? true);
  const [view, setView] = useState(() => (window.innerWidth < 768 ? 'mobile' : 'home'));
  const [seed, setSeed] = useState(0);
  const [filter, setFilter] = useState(null); // gray | blur
  const [dragging, setDragging] = useState(false);
  const [test, setTest] = useState({ step: null, wins: 0, rounds: 0 }); // step: focus | show | ask
  const inputRef = useRef(null);
  const slotRef = useRef(0);

  useEffect(() => saveSettings({ title, channel, group, dark }), [title, channel, group, dark]);

  // Miniatura wybrana na stronie głównej
  useEffect(() => {
    takeFiles().then((files) => files.length && add(files));
  }, [add]);

  // Upuszczenie i wklejenie działa na całej stronie
  useEffect(() => {
    const hasFiles = (e) => e.dataTransfer?.types.includes('Files');
    const onOver = (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      setDragging(true);
    };
    const onLeave = (e) => !e.relatedTarget && setDragging(false);
    const onDrop = (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      setDragging(false);
      add(e.dataTransfer.files);
    };
    const onPaste = (e) => e.clipboardData?.files.length && add(e.clipboardData.files);
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea, select') || e.metaKey || e.ctrlKey || e.altKey) return;
      const index = Number(e.key) - 1;
      if (index >= 0 && index < versions.length) setActive(index);
    };
    const events = { dragover: onOver, dragleave: onLeave, drop: onDrop, paste: onPaste, keydown: onKey };
    Object.entries(events).forEach(([name, handler]) => window.addEventListener(name, handler));
    return () => Object.entries(events).forEach(([name, handler]) => window.removeEventListener(name, handler));
  }, [add, setActive, versions.length]);

  // Test: kropka, sekunda feedu, pytanie
  useEffect(() => {
    if (test.step !== 'focus' && test.step !== 'show') return;
    const id = setTimeout(() => setTest((now) => ({ ...now, step: now.step === 'focus' ? 'show' : 'ask' })), 1000);
    return () => clearTimeout(id);
  }, [test.step]);

  const current = versions[active];
  const mine = {
    key: 'mine',
    mine: true,
    src: current?.url ?? `${featuredCase.img}-1280.webp`,
    title: title.trim() || (current ? t.mine.title : featuredCase.title),
    channel: channel.trim() || t.mine.channel,
    meta: t.mine.age,
    time: '10:24',
  };

  const neighbours = useMemo(() => {
    const rows = group === 'mix' ? GROUPS.flatMap((game) => NEIGHBOURS[game].slice(0, 7)) : NEIGHBOURS[group];
    return shuffled(rows, seed + GROUPS.indexOf(group) * 31 + 3).map(([id, who, name, views], i) => ({
      key: id,
      src: `/miniaturas/${id}-640.webp`,
      title: name,
      channel: CHANNELS[who].name,
      avatar: CHANNELS[who].avatar,
      meta: `${formatViews(views, language)} ${t.count}`,
      time: `${8 + ((i * 7) % 23)}:${String(10 + ((i * 13) % 50)).padStart(2, '0')}`,
    }));
  }, [group, seed, language, t]);

  // `count` filmów, a między nimi moja miniatura na jednym z pierwszych `reach` miejsc
  const items = (count, reach) => {
    const list = neighbours.slice(0, count - 1);
    const place = seed === 0 ? 1 : Math.floor(random(seed * 104729 + reach)() * reach);
    return [...list.slice(0, place), mine, ...list.slice(place)];
  };

  const choose = (slot) => {
    slotRef.current = slot;
    inputRef.current.click();
  };
  const startTest = () => {
    if (view === 'sizes') setView('home');
    setFilter(null);
    setSeed((now) => now + 1);
    setTest((now) => ({ ...now, step: 'focus' }));
  };
  const answer = (win) => setTest(({ wins, rounds }) => ({ step: null, wins: wins + win, rounds: rounds + 1 }));

  const View = VIEWS[view];
  const warning = broken ? t.warnings.broken : current && warningFor(current, t);

  return (
    <div className="grid items-start gap-3 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-4">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => {
          add(e.target.files, slotRef.current);
          e.target.value = '';
        }}
      />

      {/* --- USTAWIENIA --- (w telefonie podgląd jest między miniaturą a resztą pól) */}
      <div className="contents lg:sticky lg:top-[100px] lg:grid lg:gap-3">
        <div className="card p-4 sm:max-lg:px-[calc(50%-180px)]">
          <button
            type="button"
            onClick={() => choose(active)}
            className={cn("group relative block aspect-video w-full overflow-hidden rounded-[16px] bg-ink-800 text-center", focusRing)}
          >
            {current ? (
              <img src={current.url} alt={t.version(LETTERS[active])} className="h-full w-full object-contain" />
            ) : (
              <span className="absolute inset-0 grid place-content-center justify-items-center rounded-[16px] border-2 border-dashed border-paper/20 px-3 transition-colors duration-300 group-hover:border-signal">
                <ImagePlus size={24} className="mb-2 text-signal-ink" />
                <span className="hidden text-[16px] font-semibold tracking-[-0.01em] [@media(pointer:fine)]:block">{t.drop}</span>
                <span className="mt-0.5 hidden text-[13px] text-paper-dim [@media(pointer:fine)]:block">{t.paste}</span>
                <span className="text-[16px] font-semibold tracking-[-0.01em] [@media(pointer:fine)]:hidden">{t.choose}</span>
              </span>
            )}
          </button>

          {current ? (
            <p className="mt-2.5 px-1 text-[13px] leading-snug text-paper-dim">
              {`${current.width}×${current.height}, ${weight(current.bytes, language)}`}
            </p>
          ) : (
            <button type="button" onClick={() => choose(0)} className="btn-primary mt-3 hidden h-11 w-full rounded-[14px] text-[15px] [@media(pointer:fine)]:inline-flex">{t.choose}</button>
          )}
          {warning && (
            <p role="status" className="mt-1.5 flex gap-1.5 px-1 text-[13px] font-medium leading-snug text-signal-ink">
              <TriangleAlert size={15} className="mt-px shrink-0" />
              {warning}
            </p>
          )}

          {/* Do trzech wersji, przełączane też klawiszami 1–3 */}
          {versions.length > 0 && (
            <div className="mt-3 grid grid-cols-3 gap-2">
              {LETTERS.map((letter, i) => {
                const version = versions[i];
                return version ? (
                  <div key={letter} className="group/slot relative">
                    <button
                      type="button"
                      aria-pressed={i === active}
                      aria-label={t.version(letter)}
                      onClick={() => setActive(i)}
                      className={cn("block aspect-video w-full overflow-hidden rounded-[9px] bg-ink-800 outline outline-2 outline-offset-2 transition-[outline-color]", i === active ? "outline-paper" : "outline-transparent hover:outline-paper/25")}
                    >
                      <img src={version.url} alt="" className="h-full w-full object-cover" />
                    </button>
                    <span aria-hidden="true" className="pointer-events-none absolute bottom-1 left-1 grid h-[18px] w-[18px] place-items-center rounded-[5px] bg-black/70 text-[11px] font-bold text-white">{letter}</span>
                    <button
                      type="button"
                      aria-label={t.remove(letter)}
                      onClick={() => remove(i)}
                      className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-paper text-ink-900 opacity-0 transition-opacity focus-visible:opacity-100 group-hover/slot:opacity-100 [@media(hover:none)]:opacity-100"
                    >
                      <X size={12} strokeWidth={3} />
                    </button>
                  </div>
                ) : (
                  <button
                    key={letter}
                    type="button"
                    aria-label={t.add(letter)}
                    onClick={() => choose(versions.length)}
                    className={cn("grid aspect-video place-items-center rounded-[9px] border-2 border-dashed border-paper/15 text-[13px] font-semibold text-paper-mute transition-colors duration-300 hover:border-signal hover:text-signal-ink", focusRing)}
                  >
                    {letter}
                  </button>
                );
              })}
            </div>
          )}

        </div>

        <div className="card order-3 p-4 lg:order-none">
          <div className="space-y-2">
            <input value={title} onChange={(e) => setTitle(e.target.value)} aria-label={t.fields.title} placeholder={t.fields.title} maxLength={100} className={field} />
            <input value={channel} onChange={(e) => setChannel(e.target.value)} aria-label={t.fields.channel} placeholder={t.fields.channel} maxLength={50} className={field} />
            <label className="flex items-center justify-between gap-3 pl-1 pt-1 text-[14px] text-paper-dim">
              {t.around}
              <select value={group} onChange={(e) => setGroup(e.target.value)} className={cn(field, "w-auto cursor-pointer py-2 pr-2")}>
                <option value="mix">{t.mix}</option>
                {GROUPS.map((game) => <option key={game} value={game}>{games[game].name[language]}</option>)}
              </select>
            </label>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <Toggle on={filter === 'gray'} onClick={() => setFilter(filter === 'gray' ? null : 'gray')}>{t.gray}</Toggle>
              <Toggle on={filter === 'blur'} onClick={() => setFilter(filter === 'blur' ? null : 'blur')}>{t.blur}</Toggle>
            </div>
          </div>

          <a href="#contacto" className={cn("group mt-4 flex items-center justify-between gap-3 rounded-[14px] bg-signal-soft/[0.14] px-4 py-3 text-[14px] font-semibold leading-snug", focusRing)}>
            <span>
              {t.cta}
              <span className="block text-signal-ink">{t.order}</span>
            </span>
            <ArrowRight size={18} className="shrink-0 text-signal-ink transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      {/* --- PODGLĄD --- */}
      <div className="card order-2 min-w-0 overflow-hidden lg:order-none">
        <div className="flex flex-wrap items-center gap-2 p-3">
          <div role="tablist" aria-label={t.viewsLabel} className="-mx-3 flex gap-1 overflow-x-auto px-3 [scrollbar-width:none] max-sm:gap-0 max-sm:[mask-image:linear-gradient(to_right,#000_86%,transparent)]">
            {Object.keys(VIEWS).map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={view === key}
                onClick={() => setView(key)}
                className={cn("h-10 whitespace-nowrap rounded-full px-3 text-[14px] font-semibold transition-colors duration-300 sm:px-4", focusRing, view === key ? "gloss" : "text-paper-dim hover:text-paper")}
              >
                {t.views[key]}
              </button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-2 max-md:w-full">
            {test.rounds > 0 && <span className="whitespace-nowrap px-1 text-[14px] font-semibold tabular-nums text-signal-ink max-md:order-last max-md:ml-auto">{t.test.score(test.wins, test.rounds)}</span>}
            <Toggle on={false} onClick={startTest} icon={Timer}>{t.test.start}</Toggle>
            <Toggle on={false} onClick={() => setSeed(seed + 1)} icon={Shuffle} label={t.shuffle}><span className="max-md:hidden">{t.shuffle}</span></Toggle>
            <Toggle on={false} onClick={() => setDark(!dark)} icon={dark ? Sun : Moon} label={dark ? t.light : t.dark} />
          </div>
        </div>

        <div
          style={{ ...THEMES[dark ? 'dark' : 'light'], background: 'var(--u-bg)', fontFamily: 'Roboto, Arial, sans-serif' }}
          className="relative min-h-[320px] overflow-hidden transition-colors duration-300"
        >
          <div aria-hidden="true" className={cn("select-none", filter === 'gray' && "grayscale", filter === 'blur' && "blur-[5px]")}>
            <View items={items} mine={mine} t={t} />
          </div>

          {(test.step === 'focus' || test.step === 'ask') && (
            <div className="absolute inset-0 pt-[190px] text-center md:pt-[230px]" style={{ background: 'var(--u-bg)', color: 'var(--u-text)' }}>
              {test.step === 'focus' ? (
                <p className="font-sans text-[15px]">
                  <span className="mx-auto mb-4 block h-4 w-4 rounded-full bg-signal" />
                  {t.test.focus}
                </p>
              ) : (
                <div className="px-6 font-sans">
                  <p className="title text-[clamp(1.5rem,3vw,2.25rem)]">{t.test.ask}</p>
                  <div className="mt-6 flex justify-center gap-3">
                    <button type="button" autoFocus onClick={() => answer(1)} className="btn-primary">{t.test.mine}</button>
                    <button type="button" onClick={() => answer(0)} className="btn bg-[color:var(--u-fill)]">{t.test.other}</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {dragging && (
            <div className="absolute inset-0 bg-signal/90 pt-[190px] text-center font-sans text-white md:pt-[230px]">
              <p className="title text-[clamp(1.75rem,4vw,3rem)]">{t.dropHere}</p>
            </div>
          )}
        </div>

        <p className="px-5 py-3 text-[12px] leading-relaxed text-paper-mute">{t.note}</p>
      </div>
    </div>
  );
};

export default Simulator;
