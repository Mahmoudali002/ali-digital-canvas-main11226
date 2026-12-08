import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type RevealTag = "div" | "li" | "section" | "article" | "span";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: RevealTag;
}

export const Reveal = ({ children, delay = 0, className = "", as = "div" }: RevealProps) => {
  const prefersReducedMotion = useReducedMotion();
  const [shown, setShown] = useState<boolean>(prefersReducedMotion);
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      setShown(true);
      return;
    }

    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [prefersReducedMotion]);

  const isVisible = prefersReducedMotion || shown;
  const style: CSSProperties = prefersReducedMotion
    ? { opacity: 1, transform: "none" }
    : {
        transitionDelay: `${delay}ms`,
        transform: isVisible ? "translateY(0)" : "translateY(24px)",
        opacity: isVisible ? 1 : 0,
      };

  const baseClassName = prefersReducedMotion
    ? className
    : `transition-all duration-700 ease-out will-change-transform ${className}`;

  if (as === "li") {
    return (
      <li
        ref={(node) => {
          ref.current = node;
        }}
        style={style}
        className={baseClassName}
      >
        {children}
      </li>
    );
  }

  if (as === "section") {
    return (
      <section
        ref={(node) => {
          ref.current = node;
        }}
        style={style}
        className={baseClassName}
      >
        {children}
      </section>
    );
  }

  if (as === "article") {
    return (
      <article
        ref={(node) => {
          ref.current = node;
        }}
        style={style}
        className={baseClassName}
      >
        {children}
      </article>
    );
  }

  if (as === "span") {
    return (
      <span
        ref={(node) => {
          ref.current = node;
        }}
        style={style}
        className={baseClassName}
      >
        {children}
      </span>
    );
  }

  return (
    <div
      ref={(node) => {
        ref.current = node;
      }}
      style={style}
      className={baseClassName}
    >
      {children}
    </div>
  );
};

export default Reveal;
