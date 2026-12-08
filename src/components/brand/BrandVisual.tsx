/**
 * Architectural AI lattice motif used as a restrained brand accent.
 * Pure SVG with zero continuous JavaScript loops and full reduced-motion support.
 */
export function BrandVisual({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id="ma-lattice-stroke" x1="20" y1="20" x2="340" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.45" />
          <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.35" />
        </linearGradient>
        <radialGradient id="ma-lattice-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.16" />
          <stop offset="65%" stopColor="hsl(var(--accent))" stopOpacity="0.06" />
          <stop offset="100%" stopColor="hsl(var(--background))" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="180" cy="180" r="165" fill="url(#ma-lattice-glow)" />
      <circle cx="180" cy="180" r="142" stroke="url(#ma-lattice-stroke)" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="180" cy="180" r="98" stroke="hsl(var(--border))" strokeWidth="1" />

      {/* Precision vector connections */}
      <path
        d="M84 116 L180 62 L276 116 L276 244 L180 298 L84 244 Z"
        stroke="url(#ma-lattice-stroke)"
        strokeWidth="1.25"
      />
      <path
        d="M84 116 L276 244 M276 116 L84 244 M180 62 L180 298"
        stroke="hsl(var(--border))"
        strokeWidth="0.9"
        strokeOpacity="0.7"
      />

      {/* Structured AI anchor nodes */}
      {[
        [180, 62, true],
        [276, 116, false],
        [276, 244, true],
        [180, 298, false],
        [84, 244, true],
        [84, 116, false],
      ].map(([cx, cy, accent], idx) => (
        <g key={idx}>
          <circle
            cx={cx as number}
            cy={cy as number}
            r="6"
            fill="hsl(var(--surface))"
            stroke={accent ? "hsl(var(--accent))" : "hsl(var(--primary))"}
            strokeWidth="1.5"
          />
          <circle
            cx={cx as number}
            cy={cy as number}
            r="2.2"
            fill={accent ? "hsl(var(--accent))" : "hsl(var(--primary))"}
          />
        </g>
      ))}
    </svg>
  );
}

export default BrandVisual;
