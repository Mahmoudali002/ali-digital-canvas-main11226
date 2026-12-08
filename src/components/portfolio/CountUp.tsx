import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export const CountUp = ({ end, duration = 1600 }: { end: number; duration?: number }) => {
  const prefersReducedMotion = useReducedMotion();
  const [value, setValue] = useState(prefersReducedMotion ? end : 0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setValue(end);
      started.current = true;
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setValue(end);
      return;
    }

    let rafId = 0;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (t: number) => {
            const p = Math.min(1, (t - start) / duration);
            setValue(Math.round(end * (1 - Math.pow(1 - p, 3))));
            if (p < 1) {
              rafId = requestAnimationFrame(tick);
            }
          };
          rafId = requestAnimationFrame(tick);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [end, duration, prefersReducedMotion]);

  return <span ref={ref}>{value}</span>;
};

export default CountUp;
