export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const isFinePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches;

export const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));

// Przelicza wartość z zakresu [a, b] na [0, 1]
export const range = (v, a, b) => clamp((v - a) / (b - a));

// Easing do animacji sterowanych scrollem
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);
export const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// --- PRZEWIJANIE ---
// Jest natywne: przeglądarka robi je poza głównym wątkiem, więc nie szarpie i nie ma własnej bezwładności,
// która po przejściu na inną stronę ciągnęłaby ją w dół. Płynne są tylko skoki do sekcji.
const FAR = 2;       // od tylu wysokości ekranu skok jest daleki
const GLIDE = 0.6;   // tyle z niego przewija się płynnie

const isFar = (el) => !prefersReducedMotion() && Math.abs(el.getBoundingClientRect().top) > window.innerHeight * FAR;

// Przy dalekim skoku strona jest od razu blisko celu, a płynnie dojeżdża tylko ostatni kawałek.
// Przelot przez dziesięć sekcji szarpał, bo po drodze wszystko naraz się wczytywało i wjeżdżało.
export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (isFar(el)) {
    const { top } = el.getBoundingClientRect();
    window.scrollBy({ top: top - Math.sign(top) * window.innerHeight * GLIDE, behavior: 'instant' });
  }
  el.scrollIntoView();
};

// Włączone dopiero po wczytaniu, żeby wejście prosto w link do sekcji od razu było na miejscu.
export const initSmoothAnchors = () => {
  if (prefersReducedMotion()) return () => {};
  const root = document.documentElement;
  root.style.scrollBehavior = 'smooth';
  // Bliskie skoki robi sama przeglądarka. Przy dalekich robimy to samo co ona: wpis w historii, zdarzenie i fokus.
  const onClick = (e) => {
    if (e.defaultPrevented || e.button || opensNewTab(e)) return;
    const link = e.target.closest?.('a[href*="#"]');
    if (!link || link.target || link.pathname !== window.location.pathname) return;
    const el = document.getElementById(link.hash.slice(1));
    if (!el || !isFar(el)) return;
    e.preventDefault();
    if (link.hash !== window.location.hash) {
      window.history.pushState(null, '', link.hash);
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    }
    if (!el.matches('a, button, [tabindex]')) el.tabIndex = -1;
    el.focus({ preventScroll: true });
    scrollToId(el.id);
  };
  document.addEventListener('click', onClick);
  return () => {
    root.style.scrollBehavior = '';
    document.removeEventListener('click', onClick);
  };
};

// --- KLIKNIĘCIA ---
// Kliknięcie z Ctrl, Shift itd. otwiera link w nowej karcie albo oknie: wtedy nie przejmujemy go
export const opensNewTab = (e) => e.metaKey || e.ctrlKey || e.shiftKey || e.altKey;

// Gdy ręka drgnie przy klikaniu, przeglądarka zaczyna przeciągać link albo obrazek i kliknięcie przepada.
// Napisów na przyciskach nie da się też zaznaczyć (patrz index.css).
export const initSteadyClicks = () => {
  const onDrag = (e) => {
    const el = e.target.nodeType === 1 ? e.target : e.target.parentElement;
    if (el?.closest('a, button')) e.preventDefault();
  };
  document.addEventListener('dragstart', onDrag);
  return () => document.removeEventListener('dragstart', onDrag);
};

// Od razu ustawia element na środku ekranu (także przy zablokowanym przewijaniu)
export const jumpTo = (el) => {
  const r = el.getBoundingClientRect();
  window.scrollTo({ top: window.scrollY + r.top + r.height / 2 - window.innerHeight / 2, behavior: 'instant' });
};

export const lockScroll = (locked) => {
  // Na Windowsie pasek przewijania zajmuje miejsce – rekompensujemy go, żeby strona nie skakała
  const scrollbar = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.paddingRight = locked && scrollbar > 0 ? `${scrollbar}px` : '';
  document.body.style.overflow = locked ? 'hidden' : '';
};

// --- WJAZD ELEMENTÓW PRZY PRZEWIJANIU ---
// Elementy z atrybutem data-reveal pojawiają się, gdy wjadą na ekran.
// Klasa "reveal" dodawana jest dopiero z JS, więc bez JS wszystko jest po prostu widoczne.
export const initReveal = () => {
  if (prefersReducedMotion()) return () => {};
  const els = [...document.querySelectorAll('[data-reveal]')];
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }),
    { rootMargin: '0px 0px -6% 0px' }
  );
  els.forEach((el) => {
    // Powrót w środek strony: to, co od razu widać, nie wjeżdża drugi raz
    if (window.scrollY > 0 && el.getBoundingClientRect().top < window.innerHeight) return;
    // data-reveal="words" – nagłówek wchodzi słowo po słowie (komponent Words), "steps" – kroki po kolei (Workflow)
    const { reveal } = el.dataset;
    el.classList.add(reveal ? `reveal-${reveal}` : 'reveal');
    observer.observe(el);
  });
  return () => observer.disconnect();
};
