#!/usr/bin/env node
/**
 * Generative geometric pattern — parametric eight-fold tiling.
 *
 * The drawing is produced by rules, not by hand placement:
 *   1. a square grid of cells, each cell holding one octagon inscribed in the cell,
 *   2. the corner gaps between four octagons filled with an eight-point star
 *      built from two squares rotated 45 degrees against each other,
 *   3. a seeded pass that decides, per octagon, whether it stays open, takes an
 *      accent stroke, or is filled,
 *   4. a mirrored symmetry so the left half echoes the right half and the top
 *      echoes the bottom.
 *
 * Colours are the portfolio's own dark-theme tokens.
 *
 * Usage: node scripts/generative/pattern.mjs --seed 20261223 --out pattern.svg [--size 1600] [--cells 6]
 */
import { writeFileSync } from "node:fs";

const argv = process.argv.slice(2);
const args = {};
for (let i = 0; i < argv.length; i += 1) {
  if (argv[i].startsWith("--")) args[argv[i].slice(2)] = argv[i + 1];
}

const SEED = Number(args.seed ?? 20261223);
const SIZE = Number(args.size ?? 1600);
const CELLS = Number(args.cells ?? 6);
const OUT = args.out ?? "pattern.svg";

// Portfolio dark-theme palette (src/index.css .dark)
const C = {
  background: "#060D1A",
  surface: "#0B1528",
  elevated: "#122038",
  border: "#1F314D",
  primary: "#3B82F6",
  glow: "#60A5FA",
  accent: "#22D3EE",
  ink: "#F8FAFC",
};

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = rng(SEED);
const hash = (x, y) => Math.abs(Math.sin(x * 91.7 + y * 47.3 + SEED * 0.013) * 43758.5453) % 1;

const pad = SIZE * 0.07; // outer margin, so the tiling never runs off the frame
const u = (SIZE - pad * 2) / CELLS;
const out = [];
const add = (s) => out.push(s);
const f = (n) => n.toFixed(2);

// Regular octagon inscribed in a cell, flat sides facing the axes.
function octagon(cx, cy, r) {
  return Array.from({ length: 8 }, (_, i) => {
    const a = Math.PI / 8 + (i * Math.PI) / 4;
    return `${f(cx + r * Math.cos(a))},${f(cy + r * Math.sin(a))}`;
  }).join(" ");
}

// Eight-point star from two squares rotated 45 degrees against each other.
function star(cx, cy, r) {
  const sq = (rot) =>
    Array.from({ length: 4 }, (_, i) => {
      const a = rot + (i * Math.PI) / 2;
      return `${f(cx + r * Math.cos(a))},${f(cy + r * Math.sin(a))}`;
    }).join(" ");
  return [sq(Math.PI / 4), sq(0)];
}

add(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" width="${SIZE}" height="${SIZE}">`);
add(`<defs><radialGradient id="glow" cx="50%" cy="50%" r="60%">
  <stop offset="0%" stop-color="${C.primary}" stop-opacity="0.16"/>
  <stop offset="60%" stop-color="${C.primary}" stop-opacity="0.03"/>
  <stop offset="100%" stop-color="${C.background}" stop-opacity="0"/>
</radialGradient></defs>`);
add(`<rect width="${SIZE}" height="${SIZE}" fill="${C.background}"/>`);
add(`<rect width="${SIZE}" height="${SIZE}" fill="url(#glow)"/>`);

// Faint ground grid: the rule the tiling is built on.
for (let i = 0; i <= CELLS; i += 1) {
  const p = pad + i * u;
  add(`<line x1="${f(p)}" y1="${f(pad)}" x2="${f(p)}" y2="${f(SIZE - pad)}" stroke="${C.border}" stroke-width="1" opacity="0.35"/>`);
  add(`<line x1="${f(pad)}" y1="${f(p)}" x2="${f(SIZE - pad)}" y2="${f(p)}" stroke="${C.border}" stroke-width="1" opacity="0.35"/>`);
}

const r = (u / 2) * 0.985; // octagon circumradius: neighbours just meet
const sw = u * 0.018;

// Layer 1 + 2: octagons and the stars in the gaps between four of them.
for (let y = 0; y < CELLS; y += 1) {
  for (let x = 0; x < CELLS; x += 1) {
    const mx = x < CELLS / 2 ? x : CELLS - 1 - x;
    const my = y < CELLS / 2 ? y : CELLS - 1 - y;
    const h = hash(mx, my);
    const cx = pad + x * u + u / 2;
    const cy = pad + y * u + u / 2;

    let fill = "none";
    let stroke = C.primary;
    if (h > 0.82) {
      fill = C.elevated;
      stroke = C.accent;
    } else if (h > 0.62) {
      stroke = C.accent;
    } else if (h < 0.14) {
      fill = C.surface;
      stroke = C.glow;
    }

    add(`<polygon points="${octagon(cx, cy, r)}" fill="${fill}" stroke="${stroke}" stroke-width="${f(sw)}"/>`);

    // Inner square turned 45 degrees: the "seal" inside each octagon.
    const inner = r * 0.52;
    add(`<polygon points="${Array.from({ length: 4 }, (_, i) => {
      const a = Math.PI / 4 + (i * Math.PI) / 2;
      return `${f(cx + inner * Math.cos(a))},${f(cy + inner * Math.sin(a))}`;
    }).join(" ")}" fill="none" stroke="${h > 0.5 ? C.accent : C.border}" stroke-width="${f(sw * 0.55)}" opacity="0.85"/>`);
  }
}

// Stars sit on the grid intersections between four octagons.
for (let y = 0; y <= CELLS; y += 1) {
  for (let x = 0; x <= CELLS; x += 1) {
    const mx = Math.min(x, CELLS - x);
    const my = Math.min(y, CELLS - y);
    const h = hash(mx + 40, my + 40);
    const cx = pad + x * u;
    const cy = pad + y * u;
    const [s1, s2] = star(cx, cy, u * 0.19);
    const stroke = h > 0.6 ? C.accent : C.glow;
    add(`<polygon points="${s1}" fill="none" stroke="${stroke}" stroke-width="${f(sw * 0.5)}" opacity="0.9"/>`);
    add(`<polygon points="${s2}" fill="none" stroke="${stroke}" stroke-width="${f(sw * 0.5)}" opacity="0.55"/>`);
    add(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(u * 0.012)}" fill="${C.ink}" opacity="0.5"/>`);
  }
}

// Frame
add(`<rect x="${f(pad * 0.55)}" y="${f(pad * 0.55)}" width="${f(SIZE - pad * 1.1)}" height="${f(SIZE - pad * 1.1)}" fill="none" stroke="${C.border}" stroke-width="2"/>`);
add("</svg>");

writeFileSync(OUT, out.join("\n"), "utf8");
console.log(`pattern: seed=${SEED} cells=${CELLS} size=${SIZE} -> ${OUT}`);
