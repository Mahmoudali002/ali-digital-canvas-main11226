#!/usr/bin/env node
/**
 * Generative logo system — one parametric mark, twelve states.
 *
 * The mark is not drawn; it is derived from a single rule and one parameter:
 *
 *   1. a regular polygon of n vertices on a circle;
 *   2. the vertices joined in a fixed stride k, which turns the polygon into a
 *      star polygon {n/k} — the same construction families of geometric marks
 *      have used for centuries, expressed as a loop;
 *   3. a gold ring inscribed at a fixed ratio, so every state keeps one
 *      constant element and reads as the same brand;
 *   4. a gold dot on every vertex, so the mark scales down without losing its
 *      rhythm.
 *
 * The twelve states step n and k together, which is why they differ in
 * character while staying one system.
 *
 * Colours are the portfolio's dark-theme navy plus the gold accent.
 *
 * Usage: node scripts/generative/logo.mjs --out logo.svg [--size 2400]
 */
import { writeFileSync } from "node:fs";

const argv = process.argv.slice(2);
const args = {};
for (let i = 0; i < argv.length; i += 1) {
  if (argv[i].startsWith("--")) args[argv[i].slice(2)] = argv[i + 1];
}

const SIZE = Number(args.size ?? 2400);
const OUT = args.out ?? "logo.svg";
const COLS = 4;
const ROWS = 3;
const COUNT = COLS * ROWS;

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

// The rule: a star polygon {n/k} with n vertices joined at stride k.
function starPolygon(n, k, r, cx, cy, rot) {
  const pts = [];
  for (let i = 0; i < n; i += 1) {
    const a = rot + (i * 2 * Math.PI) / n;
    pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  const d = [];
  for (let i = 0; i < n; i += 1) {
    const p = pts[(i * k) % n];
    d.push(`${i === 0 ? "M" : "L"} ${f(p[0])},${f(p[1])}`);
  }
  return `${d.join(" ")} Z`;
}

add(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" width="${SIZE}" height="${SIZE}">`,
);
add(`<defs>
  <radialGradient id="ground" cx="46%" cy="40%" r="82%">
    <stop offset="0%" stop-color="#1b2f50"/>
    <stop offset="42%" stop-color="${C.elevated}"/>
    <stop offset="100%" stop-color="${C.void}"/>
  </radialGradient>
  <linearGradient id="goldStroke" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="${C.goldLight}"/>
    <stop offset="55%" stop-color="${C.gold}"/>
    <stop offset="100%" stop-color="${C.goldDeep}"/>
  </linearGradient>
  <radialGradient id="vignette" cx="50%" cy="50%" r="72%">
    <stop offset="50%" stop-color="${C.void}" stop-opacity="0"/>
    <stop offset="100%" stop-color="${C.void}" stop-opacity="0.86"/>
  </radialGradient>
  <filter id="soft" x="-40%" y="-40%" width="180%" height="180%">
    <feGaussianBlur stdDeviation="${f(SIZE * 0.01)}"/>
  </filter>
  <filter id="grain" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="41"/>
    <feColorMatrix type="saturate" values="0"/>
  </filter>
</defs>`);
add(`<rect width="${SIZE}" height="${SIZE}" fill="url(#ground)"/>`);

const margin = SIZE * 0.075;
const gap = SIZE * 0.028;
const cw = (SIZE - margin * 2 - gap * (COLS - 1)) / COLS;
const ch = (SIZE - margin * 2 - gap * (ROWS - 1)) / ROWS;
const R = Math.min(cw, ch) * 0.36;

for (let i = 0; i < COUNT; i += 1) {
  const col = i % COLS;
  const row = Math.floor(i / COLS);
  const x = margin + col * (cw + gap);
  const y = margin + row * (ch + gap);
  const cx = x + cw / 2;
  const cy = y + ch / 2;

  const n = 7 + i; // 7 → 18 vertices
  // Stride: the smallest step above 1 that is coprime with n and never
  // collapses the star into a line through the centre. Coprime keeps the mark
  // one continuous figure, so every vertex belongs to it.
  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  let k = 1;
  for (let c = 2; c * 2 < n; c += 1) {
    if (gcd(n, c) === 1) {
      k = c;
      break;
    }
  }
  const rot = (i * Math.PI) / 26;

  // Plate: a soft surface so each state sits in its own field.
  add(
    `<rect x="${f(x)}" y="${f(y)}" width="${f(cw)}" height="${f(ch)}" rx="${f(cw * 0.06)}" fill="${C.surface}" opacity="0.72"/>`,
  );
  add(
    `<rect x="${f(x)}" y="${f(y)}" width="${f(cw)}" height="${f(ch)}" rx="${f(cw * 0.06)}" fill="none" stroke="${C.border}" stroke-width="${f(SIZE * 0.0006)}" opacity="0.5"/>`,
  );

  // Construction: the circle and the crosshair the mark is derived from.
  add(
    `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R)}" fill="none" stroke="${C.border}" stroke-width="${f(SIZE * 0.0005)}" opacity="0.55"/>`,
  );
  add(
    `<line x1="${f(cx - R * 1.16)}" y1="${f(cy)}" x2="${f(cx + R * 1.16)}" y2="${f(cy)}" stroke="${C.border}" stroke-width="${f(SIZE * 0.0005)}" opacity="0.4"/>`,
  );
  add(
    `<line x1="${f(cx)}" y1="${f(cy - R * 1.16)}" x2="${f(cx)}" y2="${f(cy + R * 1.16)}" stroke="${C.border}" stroke-width="${f(SIZE * 0.0005)}" opacity="0.4"/>`,
  );

  // The mark.
  add(
    `<path d="${starPolygon(n, k, R, cx, cy, rot)}" fill="none" stroke="${C.glow}" stroke-width="${f(SIZE * 0.0028)}" stroke-linejoin="round" opacity="0.95"/>`,
  );
  add(
    `<path d="${starPolygon(n, k, R * 0.62, cx, cy, -rot)}" fill="none" stroke="${C.blue}" stroke-width="${f(SIZE * 0.0016)}" opacity="0.8"/>`,
  );
  add(
    `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R * 0.3)}" fill="${C.gold}" fill-opacity="0.1" stroke="url(#goldStroke)" stroke-width="${f(SIZE * 0.0028)}" opacity="0.98"/>`,
  );

  // Vertex dots: gold on a few states, blue elsewhere, so the set has rhythm.
  const goldDots = i % 3 !== 1;
  for (let v = 0; v < n; v += 1) {
    const a = rot + (v * 2 * Math.PI) / n;
    add(
      `<circle cx="${f(cx + R * Math.cos(a))}" cy="${f(cy + R * Math.sin(a))}" r="${f(SIZE * 0.0034)}" fill="${goldDots ? C.gold : C.glow}" opacity="0.95"/>`,
    );
  }

  // A faint halo behind the mark, strongest in the middle of the sheet.
  const near = 1 - Math.hypot(col - 1.5, row - 1) / 2.6;
  add(
    `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(R * 1.5)}" fill="${C.gold}" opacity="${f(0.03 + near * 0.05)}" filter="url(#soft)"/>`,
  );
}

add(`<rect width="${SIZE}" height="${SIZE}" fill="url(#vignette)"/>`);
add(`<rect width="${SIZE}" height="${SIZE}" filter="url(#grain)" opacity="0.06"/>`);
add("</svg>");

writeFileSync(OUT, out.join("\n"), "utf8");
console.log(`logo: size=${SIZE} states=${COUNT} -> ${OUT}`);
