// Wielki napis w stopce: litery "THUMBPRO" z setek małych plusów, takich jak ten w logo. Oświetla je duży pomarańczowy plus.
// Pod myszą plusy zapalają się i obracają, a kliknięcie puszcza przez napis falę.
// Wszystko jest na jednym canvasie. W spoczynku nic się nie rysuje, a w ruchu tylko te plusy, które się zmieniają.
import { clamp, prefersReducedMotion } from './motion';

// Litery kroju "poster" zamienione na krzywe: lewy brzeg, prawy brzeg i kształt
const LETTERS = {
  T: [0, 96.3, 'M28.6 151.5V36.8H0V2.6H96.3V36.8H68.2V151.5Z'],
  H: [105.7, 199.4, 'M105.7 151.5V2.6H145.3V59.1H159.8V2.6H199.4V151.5H159.8V93.1H145.3V151.5Z'],
  U: [213, 306.8, 'M260 154.1Q245.5 154.1 234.9 149.3Q224.3 144.4 218.7 132.9Q213 121.5 213 101.8V2.6H252.7V103.9Q252.7 111.5 253.7 115.9Q254.8 120.4 259.6 120.4Q264.6 120.4 265.9 115.9Q267.2 111.5 267.2 103.9V2.6H306.8V101.8Q306.8 121.5 301.1 132.9Q295.5 144.4 285.1 149.3Q274.7 154.1 260 154.1Z'],
  M: [320.4, 455.7, 'M320.4 151.5V2.6H375L383 55.2Q383.6 59.5 384.5 65.8Q385.4 72.1 386.3 78.5Q387.3 84.9 388 89.8H390.1Q390.8 85.7 391.6 79.7Q392.5 73.6 393.4 67.2Q394.2 60.8 394.9 55.4L402.5 2.6H455.7V151.5H418.3V108.7Q418.3 97 418.7 87.2Q419.1 77.5 419.6 70.5Q420 63.4 420 60.4H418.1Q417.6 63 417 66.6Q416.3 70.1 415.8 73.4Q415.2 76.6 414.8 78.8L403.1 151.5H373L361.3 78.8Q361.1 76.6 360.5 73.4Q359.8 70.1 359.3 66.6Q358.7 63 358.3 60.4H356.4Q356.8 65.8 357.1 73.9Q357.4 82.1 357.7 91.1Q357.9 100.2 357.9 108.7V151.5Z'],
  B: [470.4, 567.4, 'M470.4 151.5V2.6H526.1Q537.8 2.6 546.5 6.7Q555.3 10.8 560.2 18.7Q565.1 26.6 565.1 38.5Q565.1 47.8 562.2 54.7Q559.4 61.5 554.6 66.1Q549.7 70.8 543.4 73.8V74.7Q550.1 77.1 555.5 81Q560.9 84.9 564.2 91.6Q567.4 98.3 567.4 108.9Q567.4 121.9 561.8 131.5Q556.2 141.2 546.2 146.4Q536.3 151.5 523.5 151.5ZM509.2 116.9H519.6Q523.3 116.9 525.7 113.4Q528 110 528 103.1Q528 99.8 527 97.1Q525.9 94.4 523.9 92.9Q522 91.4 519.6 91.4H509.2ZM509.2 60.6H518.3Q520.9 60.6 522.8 59Q524.8 57.4 525.8 54.3Q526.7 51.3 526.7 46.8Q526.7 42 524.4 38.6Q522 35.3 518.3 35.3H509.2Z'],
  P: [575.7, 670.9, 'M575.7 151.5V2.6H632.2Q646.2 2.6 654.8 8.8Q663.3 14.9 667.1 26.2Q670.9 37.5 670.9 52.6Q670.9 68.2 666.8 80Q662.7 91.8 654 98.5Q645.4 105.2 631.5 105.2H615.3V151.5ZM615.3 73H623.3Q628.1 73 629.6 67.4Q631.1 61.9 631.1 53.9Q631.1 48.5 630.5 44.3Q630 40.1 628.3 37.7Q626.5 35.3 623.3 35.3H615.3Z'],
  R: [678.1, 779.2, 'M678.1 151.5V2.6H732Q748.6 2.6 758 8.7Q767.3 14.7 771.1 25.1Q774.8 35.5 774.8 48.3Q774.8 60 772.5 70.3Q770.1 80.5 762.7 88.1L779.2 151.5H738.3L728.1 101.5H717.7V151.5ZM717.7 70.1H726.8Q732 70.1 733.6 64.6Q735.2 59.1 735.2 52.2Q735.2 47.4 734.5 43.6Q733.7 39.8 732 37.5Q730.2 35.1 726.8 35.1H717.7Z'],
  O: [783.5, 890.5, 'M837 154.1Q818.8 154.1 807 146.4Q795.2 138.6 789.3 121.6Q783.5 104.6 783.5 77.1Q783.5 49.6 789.3 32.6Q795.2 15.6 807 7.8Q818.8 0 837 0Q855.2 0 867.1 7.8Q879 15.6 884.7 32.6Q890.5 49.6 890.5 77.1Q890.5 104.6 884.7 121.6Q879 138.6 867.1 146.4Q855.2 154.1 837 154.1ZM837 120.2Q841.5 120.2 844.1 118.2Q846.7 116.3 848 112.7Q849.3 109.1 849.8 104Q850.2 98.9 850.2 92.7V61.5Q850.2 55.2 849.8 50.2Q849.3 45.2 848 41.6Q846.7 37.9 844.1 35.9Q841.5 34 837 34Q832.4 34 829.8 35.9Q827.2 37.9 825.9 41.6Q824.6 45.2 824.2 50.2Q823.8 55.2 823.8 61.5V92.7Q823.8 98.9 824.2 104Q824.6 109.1 825.9 112.7Q827.2 116.3 829.8 118.2Q832.4 120.2 837 120.2Z'],
};
export const LETTER_SHAPES = Object.values(LETTERS).map(([, , shape]) => shape).join('');
const TOP = 2.6;       // górny brzeg liter
const TALL = 148.9;    // ich wysokość
const SPACE = 11.5;    // odstęp między literami
const PLUS = { size: 98, bar: 29 }; // duży plus: długość i grubość ramion
const WIDE = ['THUMBPRO+'];
const NARROW = ['THUMB', 'PRO+']; // na telefonie w dwóch liniach
const GAP = 0.035;                // odstęp między nimi (część szerokości)

const LIGHT = [250, 240, 232];
const HOT = [255, 112, 42];
const REACH = 0.17;    // jak daleko sięga pomarańczowe światło dużego plusa (część szerokości)
const POINTER = 0.062; // promień zapalania pod myszą (część szerokości)

// Wielkość oczka siatki -> długość i grubość plusa, w pikselach ekranu. Tylko pary, w których wypada on równo co do piksela.
const SIZES = { 5: [3, 1], 6: [4, 2], 7: [5, 1], 8: [6, 2], 10: [8, 2], 11: [9, 3], 12: [8, 2], 13: [9, 3], 15: [11, 3], 16: [12, 4], 18: [14, 4], 20: [14, 4], 22: [16, 4], 24: [18, 6] };
const nearestSize = (target) => Object.keys(SIZES).map(Number).reduce((a, b) => (Math.abs(b - target) < Math.abs(a - target) ? b : a));

const easeOutBack = (t) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;

export const drawWordmark = (canvas) => {
  const ctx = canvas.getContext('2d');
  const still = prefersReducedMotion();

  let width = 0;
  let cell = 8;
  let dots = [];         // { x, y, arm, bar, rgb, alpha, turn, far, p }
  let heat = new Float32Array(0);
  let lamp = null;       // { x, y, arm, bar, fill }
  let frame = 0;
  let last = 0;
  let shownAt = still ? -Infinity : null; // kiedy napis wjechał na ekran (null: jeszcze nie)
  let pointer = null;
  let waves = [];
  const spin = { angle: 0, target: 0, speed: 0, size: 1, press: 0 };

  // Litera narysowana w skali 4 pikseli na oczko: ich suma daje pokrycie oczka od 0 do 1
  const addLetter = ([from, to, shape], left, top, cols, rows) => {
    const sample = document.createElement('canvas');
    sample.width = cols * 4;
    sample.height = rows * 4;
    const s = sample.getContext('2d', { willReadFrequently: true });
    const kx = sample.width / (to - from);
    const ky = sample.height / TALL;
    s.setTransform(kx, 0, 0, ky, -from * kx, -TOP * ky);
    s.fill(new Path2D(shape));
    const pixels = s.getImageData(0, 0, sample.width, sample.height).data;
    const [length, thick] = SIZES[cell];
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        let cover = 0;
        for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) cover += pixels[((row * 4 + j) * sample.width + col * 4 + i) * 4 + 3];
        if (cover < 0.5 * 16 * 255) continue;
        dots.push({
          x: left + (col + 0.5) * cell,
          y: top + (row + 0.5) * cell,
          arm: length / 2,
          bar: thick / 2,
          down: (row + 0.5) / rows,
          p: 0, // ile z wejścia ma już za sobą
          turn: (row + col) % 2 ? 1 : -1, // sąsiednie kręcą się w przeciwne strony, jak koła zębate
        });
      }
    }
  };
  const addLamp = (x, y, arm, bar) => {
    const fill = ctx.createLinearGradient(0, y - arm, 0, y + arm);
    fill.addColorStop(0, '#ff8a45');
    fill.addColorStop(0.52, '#fb5f1c');
    fill.addColorStop(1, '#ec4204');
    lamp = { x, y, arm, bar, fill };
  };

  // --- UKŁAD --- które oczka siatki leżą w literach
  const layout = () => {
    const box = canvas.getBoundingClientRect();
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    width = Math.round(box.width * dpr);
    if (!width) return false;
    canvas.width = width;
    canvas.height = Math.round(box.height * dpr);
    const lines = (box.width > box.height * 3 ? WIDE : NARROW).map((text) => {
      const signs = [...text];
      const natural = signs.reduce((sum, sign) => sum + (LETTERS[sign] ? LETTERS[sign][1] - LETTERS[sign][0] : PLUS.size) + SPACE, -SPACE);
      return { signs, scale: width / natural };
    });
    cell = nearestSize((TALL * lines[0].scale) / 22); // ok. 22 plusów na wysokość liter
    dots = [];

    let top = 0;
    lines.forEach(({ signs, scale }) => {
      // Każda litera dostaje całkowitą liczbę oczek, więc jest równa i symetryczna. Reszta szerokości idzie na odstępy.
      const rows = Math.round((TALL * scale) / cell);
      const sizes = signs.map((sign) => (LETTERS[sign] ? Math.round(((LETTERS[sign][1] - LETTERS[sign][0]) * scale) / cell) * cell : Math.round(PLUS.size * scale)));
      const space = (width - sizes.reduce((a, b) => a + b)) / (signs.length - 1);
      let left = 0;
      signs.forEach((sign, n) => {
        const x = Math.round(left);
        if (LETTERS[sign]) addLetter(LETTERS[sign], x, top, sizes[n] / cell, rows);
        else addLamp(x + sizes[n] / 2, top + (rows * cell) / 2, sizes[n] / 2, (PLUS.bar * scale) / 2);
        left += sizes[n] + space;
      });
      top += Math.round(rows * cell + GAP * width);
    });

    // Kolor w spoczynku: jasny u góry i gasnący ku dołowi, a przy dużym plusie pomarańczowy
    dots.forEach((dot) => {
      dot.far = Math.hypot(dot.x - lamp.x, dot.y - lamp.y) / width;
      const glow = Math.exp(-dot.far / REACH);
      dot.rgb = LIGHT.map((v, i) => v + (HOT[i] - v) * clamp(glow * 1.3));
      dot.alpha = clamp(1 - dot.down * 0.8 + glow * 0.4, 0.14, 1);
    });
    heat = new Float32Array(dots.length);
    return true;
  };

  // --- RYSOWANIE ---
  const drawDot = (dot, h, size) => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(dot.x - cell / 2, dot.y - cell / 2, cell, cell);
    if (size <= 0) return;
    const c = clamp(h * 1.35);
    const alpha = dot.alpha + (1 - dot.alpha) * c;
    ctx.fillStyle = `rgb(${dot.rgb.map((v, i) => Math.round(v + (HOT[i] - v) * c)).join(' ')} / ${alpha.toFixed(3)})`;
    let { arm, bar } = dot;
    if (h > 0.004 || size !== 1) {
      const a = (h * Math.PI * dot.turn) / 2;
      ctx.setTransform(Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), dot.x, dot.y);
      const k = size * (1 + 0.3 * h);
      arm = Math.min(arm * k, cell / 2);
      bar *= k;
    } else ctx.setTransform(1, 0, 0, 1, dot.x, dot.y);
    // Trzy prostokąty, które na siebie nie zachodzą (inaczej środek półprzezroczystego plusa byłby jaśniejszy)
    ctx.fillRect(-arm, -bar, arm * 2, bar * 2);
    ctx.fillRect(-bar, -arm, bar * 2, arm - bar);
    ctx.fillRect(-bar, bar, bar * 2, arm - bar);
  };

  const drawLamp = (size) => {
    const { x, y, arm, bar, fill } = lamp;
    const edge = arm * 1.15; // zapas na odbicie przy wejściu
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(x - edge, y - edge, edge * 2, edge * 2);
    if (size <= 0) return;
    // Obraca się kształt, a gradient zostaje na miejscu
    const c = Math.cos(spin.angle) * size;
    const s = Math.sin(spin.angle) * size;
    const points = [[-bar, -arm], [bar, -arm], [bar, -bar], [arm, -bar], [arm, bar], [bar, bar], [bar, arm], [-bar, arm], [-bar, bar], [-arm, bar], [-arm, -bar], [-bar, -bar]];
    ctx.beginPath();
    points.forEach(([px, py]) => ctx.lineTo(x + px * c - py * s, y + px * s + py * c));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  };

  // Wejście: najpierw zapala się duży plus, a od niego kolejne litery
  const entry = (dot, t) => clamp((t - 180 - dot.far * 1000) / 420);

  const step = (now) => {
    const dt = Math.min(40, now - (last || now - 16));
    last = now;
    const rise = 1 - Math.exp(-dt / 55);
    const cool = Math.exp(-dt / 460);
    const t = now - shownAt;
    const entering = t < 1700;
    const reach = POINTER * width * (width < 1200 ? 1.5 : 1);
    waves.forEach((w) => (w.r += w.speed * dt));
    waves = waves.filter((w) => w.r < w.end);
    let busy = entering || waves.length > 0;

    for (let i = 0; i < dots.length; i++) {
      const dot = dots[i];
      const before = heat[i];
      let goal = 0;
      if (pointer) {
        // Odległość od drogi, którą mysz przebyła od ostatniej klatki (przy szybkim ruchu nie ma przerw)
        const vx = pointer.x - pointer.px;
        const vy = pointer.y - pointer.py;
        const len = vx * vx + vy * vy;
        const k = len ? clamp(((dot.x - pointer.px) * vx + (dot.y - pointer.py) * vy) / len) : 0;
        const d = Math.hypot(dot.x - pointer.px - vx * k, dot.y - pointer.py - vy * k) / reach;
        if (d < 1) goal = (1 - d) ** 2 * (1 + 2 * d);
      }
      for (const w of waves) {
        const q = 1 - Math.abs(Math.hypot(dot.x - w.x, dot.y - w.y) - w.r) / w.band;
        if (q > goal) goal = q;
      }
      const p = entering ? entry(dot, t) : 1;
      if (p > 0 && p < 0.35) goal = 1;
      // Stygnie coraz wolniej, ale na końcu gaśnie do zera
      heat[i] = goal > before ? before + (goal - before) * rise : Math.max(goal, before * cool - dt / 6000, 0);
      const moving = heat[i] !== before;
      if (moving) busy = true; // gdy mysz stoi, plusy dochodzą do swojej wartości i pętla się zatrzymuje
      if (moving || p !== dot.p) drawDot(dot, heat[i], p <= 0 ? 0 : easeOutBack(p));
      dot.p = p;
    }
    if (pointer) {
      pointer.px = pointer.x;
      pointer.py = pointer.y;
    }

    // Duży plus na sprężynie: ćwierć obrotu po najechaniu, a przy kliknięciu wciska się jak przycisk
    const force = -210 * (spin.angle - spin.target) - 19 * spin.speed;
    spin.speed += (force * dt) / 1000;
    spin.angle += (spin.speed * dt) / 1000;
    spin.press *= Math.exp(-dt / 110);
    const turning = Math.abs(spin.angle - spin.target) > 0.0008 || Math.abs(spin.speed) > 0.004 || spin.press > 0.004;
    if (!turning) Object.assign(spin, { angle: spin.target, speed: 0, press: 0 });
    drawLamp((entering ? easeOutBack(clamp(t / 420)) : 1) * (1 - 0.14 * spin.press));
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    frame = busy || turning ? requestAnimationFrame(step) : 0;
    if (!frame) last = 0;
  };
  const wake = () => {
    if (!frame && lamp && shownAt !== null && !still) frame = requestAnimationFrame(step);
  };

  const drawStill = () => {
    dots.forEach((dot) => {
      drawDot(dot, 0, 1);
      dot.p = 1;
    });
    drawLamp(1);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  };

  // --- ZDARZENIA ---
  const at = (e) => {
    const box = canvas.getBoundingClientRect();
    const k = canvas.width / box.width;
    return { x: (e.clientX - box.left) * k, y: (e.clientY - box.top) * k };
  };
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const { x, y } = at(e);
    if (!pointer) {
      pointer = { x, y, px: x, py: y };
      spin.target += Math.PI / 2;
    }
    pointer.x = x;
    pointer.y = y;
    wake();
  };
  const onLeave = () => {
    pointer = null;
    wake();
  };
  const onClick = (e) => {
    const { x, y } = at(e);
    waves.push({ x, y, r: 0, speed: width / 1150, band: width * 0.05, end: Math.hypot(Math.max(x, width - x), canvas.height) + width * 0.05 });
    spin.press = 1;
    if (!pointer) spin.target += Math.PI / 2; // dotknięcie palcem
    wake();
  };

  const rebuild = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    if (layout() && shownAt !== null) drawStill();
  };
  const resize = new ResizeObserver(rebuild);
  resize.observe(canvas);
  const seen = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      shownAt = performance.now();
      wake();
    },
    { threshold: 0.35 }
  );
  if (!still) {
    seen.observe(canvas);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    canvas.addEventListener('click', onClick);
  }

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    seen.disconnect();
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerleave', onLeave);
    canvas.removeEventListener('click', onClick);
  };
};
