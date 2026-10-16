import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion, easeOut } from '../lib/motion';
import { parseCount, formatCount } from '../lib/number';

// Liczba odliczana od zera, gdy element pojawi się na ekranie
const CountUp = ({ value, duration = 1600, className }) => {
  const ref = useRef(null);
  const parsed = parseCount(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || !parsed || prefersReducedMotion()) return;

    el.textContent = formatCount(parsed, 0);
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / duration);
          el.textContent = formatCount(parsed, easeOut(t));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      el.textContent = value;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
};

export default CountUp;
