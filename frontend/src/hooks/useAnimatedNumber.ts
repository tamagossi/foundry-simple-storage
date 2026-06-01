import { useState, useEffect, useRef } from 'react';

export function useAnimatedNumber(target: number | string, duration: number = 600) {
  const [display, setDisplay] = useState(Number(target) || 0);
  const startRef = useRef(0);
  const fromRef = useRef(0);
  const toRef = useRef(Number(target) || 0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const to = Number(target) || 0;
    if (to === toRef.current) return;

    fromRef.current = display;
    toRef.current = to;
    startRef.current = performance.now();

    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

    const animate = (now: number) => {
      const elapsed = now - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutQuart(progress);
      const current = Math.round(fromRef.current + (to - fromRef.current) * eased);
      setDisplay(current);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(rafRef.current);
  }, [target, duration]);

  return display;
}
