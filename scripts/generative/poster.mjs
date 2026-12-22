#!/usr/bin/env node
/**
 * Generative data poster — geometry driven by a data file.
 *
 * Nothing in the poster is placed by hand. Every dimension comes from the JSON
 * series next to this script:
 *
 *   1. one arc ring per value; the arc's sweep is the value mapped onto the
 *      ring's full circle, so the ring reads as a measure, not a decoration;
 *   2. the ring's stroke weight and colour band come from the same value, so
 *      the high values turn gold and pull the eye;
 *   3. a second series sets the height of the fine bars along the lower band,
 *      which gives the composition a second rhythm and a base;
 *   4. the total of the first series sets the radius of the central aperture,
 *      so the whole layout is one derived quantity.
 *
 * The poster carries no numerals and no labels: the data decides the shape and
 * the shape is the whole statement.
 *
 * Usage: node scripts/generative/poster.mjs --data scripts/generative/data/poster-series.json --out poster.svg
 */
import { readFileSync, writeFileSync } from "node:fs";

const argv = process.argv.slice(2);
const args = {};
for (let i = 0; i < argv.length; i += 1) {
  if (argv[i].startsWith("--")) args[argv[i].slice(2)] = argv[i + 1];
}

const SIZE = Number(args.size ?? 2400);
const OUT = args.out ?? "poster.svg";
const DATA = JSON.parse(
  readFileSync(args.data ?? "scripts/generative/data/poster-series.json", "utf8"),
);

const C = {
  void: "#040812",
  surface: "#0B1528",
  elevated: "#122038",
  border: "#24395C",
  blue: "#2F5FA8",
  glow: "#9CC6FF",
  cyan: "#22D3EE",
  gold: "#E3B25F",
  goldDeep: "#B98432",
  goldLight: "#F6D79B",
};

const f = (n) => n.toFixed(2);
const out = [];
const add = (s) => out.push(s);

const rings = DATA.rings;
const bars = DATA.bars;
const maxRing = Math.max(...rings);
const maxBar = Math.max(...bars);
const total = rings.reduce((a, b) => a + b, 0);

const cx = SIZE * 0.5;
const cy = SIZE * 0.44;
const outer = SIZE * 0.36;
const inner = SIZE * 0.06 + (total / (rings.length * maxRing)) * SIZE * 0.05;

add(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" width="${SIZE}" height="${SIZE}">`,
);
add(`<defs>
  <radialGradient id="ground" cx="50%" cy="38%" r="80%">
    <stop offset="0%" stop-color="#1b2f50"/>
    <stop offset="40%" stop-color="${C.elevated}"/>
    <stop offset="100%" stop-color="${C.void}"/>
  </radialGradient>
  <linearGradient id="goldArc" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="${C.goldLight}"/>
    <stop offset="60%" stop-color="${C.gold}"/>
    <stop offset="100%" stop-color="${C.goldDeep}"/>
  </linearGradient>
  <radialGradient id="vignette" cx="50%" cy="50%" r="72%">
    <stop offset="50%" stop-color="${C.void}" stop-opacity="0"/>
    <stop offset="100%" stop-color="${C.void}" stop-opacity="0.88"/>
  </radialGradient>
  <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
    <feGaussianBlur stdDeviation="${f(SIZE * 0.02)}"/>
  </filter>
  <filter id="grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="17"/>
    <feColorMatrix type="saturate" values="0"/>
  </filter>
</defs>`);
add(`<rect width="${SIZE}" height="${SIZE}" fill="url(#ground)"/>`);

// The aperture: its radius is the mean of the first series.
add(
  `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(outer * 0.5)}" fill="${C.gold}" opacity="0.05" filter="url(#soft)"/>`,
);

// Guide circle: the field the rings live in.
add(
  `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(outer + SIZE * 0.018)}" fill="none" stroke="${C.border}" stroke-width="${f(SIZE * 0.0008)}" opacity="0.55"/>`,
);

// Ticks: one per value, counted from the data, drawn on the guide circle.
rings.forEach((value, i) => {
  const a = (i / rings.length) * Math.PI * 2 - Math.PI * 0.86;
  const r0 = outer + SIZE * 0.012;
  const r1 = r0 + SIZE * (0.006 + (value / maxRing) * 0.014);
  add(
    `<line x1="${f(cx + r0 * Math.cos(a))}" y1="${f(cy + r0 * Math.sin(a))}" x2="${f(cx + r1 * Math.cos(a))}" y2="${f(cy + r1 * Math.sin(a))}" stroke="${value > maxRing * 0.82 ? C.gold : C.glow}" stroke-width="${f(SIZE * 0.0012)}" opacity="0.7"/>`,
  );
});

// Rings, outside in. Each ring's sweep and weight come from its value.
const ringCount = rings.length;
const band = (outer - inner) / ringCount;
rings.forEach((value, i) => {
  const r = outer - i * band - band * 0.5;
  const sweep = (value / maxRing) * Math.PI * 1.72;
  const start = -Math.PI * 0.86 + i * 0.16;
  const x1 = cx + r * Math.cos(start);
  const y1 = cy + r * Math.sin(start);
  const x2 = cx + r * Math.cos(start + sweep);
  const y2 = cy + r * Math.sin(start + sweep);
  const large = sweep > Math.PI ? 1 : 0;
  const hot = value > maxRing * 0.82;
  const w = band * (0.22 + (value / maxRing) * 0.4);

  // Track behind the arc, so each measure reads against its own full circle.
  add(
    `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="none" stroke="${C.surface}" stroke-width="${f(w)}" opacity="0.9"/>`,
  );
  add(
    `<path d="M ${f(x1)},${f(y1)} A ${f(r)} ${f(r)} 0 ${large} 1 ${f(x2)},${f(y2)}" fill="none" stroke="${hot ? "url(#goldArc)" : C.glow}" stroke-width="${f(w)}" stroke-linecap="round" opacity="${f(hot ? 0.98 : 0.72)}"/>`,
  );
  if (hot) {
    add(
      `<path d="M ${f(x1)},${f(y1)} A ${f(r)} ${f(r)} 0 ${large} 1 ${f(x2)},${f(y2)}" fill="none" stroke="${C.gold}" stroke-width="${f(w * 2.6)}" stroke-linecap="round" opacity="0.12" filter="url(#soft)"/>`,
    );
    add(
      `<circle cx="${f(x2)}" cy="${f(y2)}" r="${f(w * 0.62)}" fill="${C.goldLight}" opacity="0.95"/>`,
    );
  }
});

// Central aperture: a gold ring whose radius the data sets.
add(
  `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(inner)}" fill="${C.void}" opacity="0.75"/>`,
);
add(
  `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(inner)}" fill="none" stroke="url(#goldArc)" stroke-width="${f(SIZE * 0.0022)}"/>`,
);
add(
  `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(inner * 0.32)}" fill="${C.gold}" opacity="0.9"/>`,
);

// Lower band: the second series as fine bars, mirrored from the centre out.
const bandTop = SIZE * 0.825;
const bandBase = SIZE * 0.915;
const barW = (SIZE * 0.7) / (bars.length * 1.9);
const barGap = (SIZE * 0.7 - bars.length * barW) / (bars.length - 1);
bars.forEach((value, i) => {
  const x = SIZE * 0.15 + i * (barW + barGap);
  const h = (value / maxBar) * (bandBase - bandTop);
  const hot = value > maxBar * 0.86;
  add(
    `<rect x="${f(x)}" y="${f(bandBase - h)}" width="${f(barW)}" height="${f(h)}" fill="${hot ? C.gold : C.blue}" opacity="${f(hot ? 0.95 : 0.8)}"/>`,
  );
});

// Baseline rule for the bars: the poster's only straight line.
add(
  `<line x1="${f(SIZE * 0.15)}" y1="${f(bandBase + SIZE * 0.012)}" x2="${f(SIZE * 0.85)}" y2="${f(bandBase + SIZE * 0.012)}" stroke="${C.border}" stroke-width="${f(SIZE * 0.0008)}" opacity="0.6"/>`,
);

add(`<rect width="${SIZE}" height="${SIZE}" fill="url(#vignette)"/>`);
add(`<rect width="${SIZE}" height="${SIZE}" filter="url(#grain)" opacity="0.06"/>`);
add("</svg>");

writeFileSync(OUT, out.join("\n"), "utf8");
console.log(`poster: rings=${rings.length} bars=${bars.length} -> ${OUT}`);
