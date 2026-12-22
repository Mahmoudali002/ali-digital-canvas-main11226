#!/usr/bin/env node
/**
 * Generative geometric pattern — multi-scale Truchet lattice.
 *
 * The artwork is produced by rules, never by hand placement:
 *
 *   1. a square lattice of cells; inside each cell two quarter-circle arcs run
 *      from edge midpoint to edge midpoint, in one of two orientations. The
 *      seeded orientation makes the arcs join across cell borders into long
 *      flowing paths — a labyrinth, not a repeat;
 *   2. three lattices are drawn on top of each other at different scales and
 *      weights (broad, medium, fine), so the surface gains depth and moire;
 *   3. every lattice is mirrored across both axes, so the flow is ordered while
 *      the seeded detail stays irregular;
 *   4. a seeded focal point decides where the gold layer concentrates and how
 *      strongly each layer reads, so there is one place the eye lands.
 *
 * Colours are the portfolio's dark-theme navy plus a gold accent.
 *
 * Usage:
 *   node scripts/generative/pattern.mjs --seed 20261223 --out pattern.svg \
 *        [--size 2400] [--cells 8] [--focal 0.34,0.62]
 */
import { writeFileSync } from "node:fs";

const argv = process.argv.slice(2);
const args = {};
for (let i = 0; i < argv.length; i += 1) {
  if (argv[i].startsWith("--")) args[argv[i].slice(2)] = argv[i + 1];
}

const SEED = Number(args.seed ?? 20261223);
const SIZE = Number(args.size ?? 2400);
const BASE = Number(args.cells ?? 8);
const OUT = args.out ?? "pattern.svg";

const C = {
  void: "#040812",
  deep: "#0A1424",
  surface: "#0B1528",
  elevated: "#122038",
  lifted: "#182B4D",
  border: "#24395C",
  blue: "#2F5FA8",
  glow: "#7FB4FF",
  cyan: "#22D3EE",
  gold: "#E3B25F",
  goldDeep: "#B98432",
  goldLight: "#F6D79B",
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
const hash = (x, y, salt = 0) =>
  Math.abs(Math.sin(x * 91.7 + y * 47.3 + salt * 13.7 + SEED * 0.013) * 43758.5453) % 1;

const focal = args.focal
  ? args.focal.split(",").map(Number)
  : [0.3 + rand() * 0.4, 0.3 + rand() * 0.4];

const f = (n) => n.toFixed(2);
const out = [];
const add = (s) => out.push(s);

const nearAt = (x, y) =>
  Math.max(0, 1 - Math.hypot(x / SIZE - focal[0], y / SIZE - focal[1]) * 2.2);

/**
 * One Truchet lattice.
 * cells  number of cells across
 * stroke stroke width
 * colour stroke colour
 * salt   keeps each lattice's seeded pattern independent
 */
function lattice(cells, stroke, colour, salt, opacity, dots, rotateDeg = 0, pull = 1) {
  const u = SIZE / cells;
  const r = u / 2;
  const pad = Math.ceil(cells * 0.42); // extra cells so a rotated lattice still fills the frame
  const n = cells + pad * 2;
  const o = -u / 2 - pad * u;
  const half = cells / 2;

  if (rotateDeg) {
    add(`<g transform="rotate(${rotateDeg} ${SIZE / 2} ${SIZE / 2})">`);
  }

  for (let y = 0; y < n; y += 1) {
    for (let x = 0; x < n; x += 1) {
      const mx = Math.min(x, n - 1 - x);
      const my = Math.min(y, n - 1 - y);
      const h = hash(mx, my, salt);
      const flipped = x >= n / 2;
      const orient = (h > 0.5) !== flipped;
      const px = o + x * u;
      const py = o + y * u;
      const near = nearAt(px + r, py + r);

      const d = orient
        ? `M ${f(px)},${f(py + r)} A ${f(r)} ${f(r)} 0 0 1 ${f(px + r)},${f(py)} M ${f(px + r)},${f(py + u)} A ${f(r)} ${f(r)} 0 0 1 ${f(px + u)},${f(py + r)}`
        : `M ${f(px + r)},${f(py)} A ${f(r)} ${f(r)} 0 0 1 ${f(px + u)},${f(py + r)} M ${f(px)},${f(py + r)} A ${f(r)} ${f(r)} 0 0 1 ${f(px + r)},${f(py + u)}`;

      add(
        `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${f(stroke)}" stroke-linecap="round" opacity="${f(Math.min(1, opacity * (0.1 + near ** 1.7 * 1.5 * pull)))}"/>`,
      );

      if (dots && h > 0.72) {
        add(
          `<circle cx="${f(px + r)}" cy="${f(py + r)}" r="${f(stroke * 0.9)}" fill="${colour}" opacity="${f(0.25 + near * 0.6)}"/>`,
        );
      }
    }
  }

  if (rotateDeg) add("</g>");
}

add(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" width="${SIZE}" height="${SIZE}">`,
);
add(`<defs>
  <radialGradient id="ground" cx="${f(focal[0] * 100)}%" cy="${f(focal[1] * 100)}%" r="80%">
    <stop offset="0%" stop-color="#1d3357"/>
    <stop offset="42%" stop-color="${C.elevated}"/>
    <stop offset="100%" stop-color="${C.void}"/>
  </radialGradient>
  <radialGradient id="warm" cx="50%" cy="50%" r="50%">
    <stop offset="0%" stop-color="#F0B44A" stop-opacity="0.16"/>
    <stop offset="60%" stop-color="#C98A2E" stop-opacity="0.05"/>
    <stop offset="100%" stop-color="${C.goldDeep}" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="vignette" cx="50%" cy="50%" r="74%">
    <stop offset="50%" stop-color="${C.void}" stop-opacity="0"/>
    <stop offset="100%" stop-color="${C.void}" stop-opacity="0.88"/>
  </radialGradient>
  <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
    <feGaussianBlur stdDeviation="${f(SIZE * 0.012)}"/>
  </filter>
  <filter id="grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="${SEED % 89}"/>
    <feColorMatrix type="saturate" values="0"/>
  </filter>
</defs>`);
add(`<rect width="${SIZE}" height="${SIZE}" fill="url(#ground)"/>`);

// A single gold ring drawn from the focal point: the piece's one deliberate line.
add(
  `<circle cx="${f(focal[0] * SIZE)}" cy="${f(focal[1] * SIZE)}" r="${f(SIZE * 0.215)}" fill="none" stroke="${C.gold}" stroke-width="${f(SIZE * 0.0016)}" opacity="0.5"/>`,
);

// Three lattices, coarse to fine.
lattice(BASE, SIZE * 0.005, C.blue, 1, 0.95, false, 0, 1.15);
lattice(BASE * 1.75, SIZE * 0.003, C.glow, 2, 0.8, false, -7, 1.1);
lattice(BASE * 2.9, SIZE * 0.0028, C.gold, 3, 1, true, 11, 1.5);

// Depth: vignette and grain so the surface reads as printed, not plotted.
add(`<rect width="${SIZE}" height="${SIZE}" fill="url(#vignette)"/>`);
add(`<rect width="${SIZE}" height="${SIZE}" filter="url(#grain)" opacity="0.06"/>`);
add("</svg>");

writeFileSync(OUT, out.join("\n"), "utf8");
console.log(
  `pattern: seed=${SEED} base=${BASE} size=${SIZE} focal=${focal.map((n) => n.toFixed(2)).join(",")} -> ${OUT}`,
);
