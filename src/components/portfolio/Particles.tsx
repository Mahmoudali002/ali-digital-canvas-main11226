import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export const Particles = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let isVisible = true;
    let isDocumentVisible = typeof document === "undefined" ? true : !document.hidden;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      canvas.width = parent.offsetWidth * dpr;
      canvas.height = parent.offsetHeight * dpr;
      canvas.style.width = `${parent.offsetWidth}px`;
      canvas.style.height = `${parent.offsetHeight}px`;
    };
    resize();

    const count = Math.min(70, Math.floor((canvas.width * canvas.height) / 26000));
    const dots = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3 * dpr,
      vy: (Math.random() - 0.5) * 0.3 * dpr,
      r: (Math.random() * 1.4 + 0.4) * dpr,
    }));

    const onResize = () => {
      resize();
      for (const d of dots) {
        if (d.x > canvas.width) d.x = Math.random() * canvas.width;
        if (d.y > canvas.height) d.y = Math.random() * canvas.height;
      }
    };
    window.addEventListener("resize", onResize);

    const tick = () => {
      if (!isVisible || !isDocumentVisible) {
        raf = 0;
        return;
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
        if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(139,92,246,0.5)";
        ctx.fill();
      }
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const dist = Math.hypot(dx, dy);
          const max = 110 * dpr;
          if (dist < max) {
            ctx.strokeStyle = `rgba(34,211,238,${(1 - dist / max) * 0.18})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };

    const resumeIfActive = () => {
      if (isVisible && isDocumentVisible && raf === 0) {
        raf = requestAnimationFrame(tick);
      }
    };

    const onVisibilityChange = () => {
      isDocumentVisible = !document.hidden;
      resumeIfActive();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    let io: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(([entry]) => {
        isVisible = entry.isIntersecting;
        resumeIfActive();
      });
      io.observe(canvas);
    }

    tick();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      io?.disconnect();
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return <canvas ref={ref} className="absolute inset-0 h-full w-full opacity-70" aria-hidden="true" />;
};

export default Particles;
