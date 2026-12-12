import fs from "node:fs";
import { build } from "esbuild";

const root = "/downloads/work";

async function loadTs(entry, outfile) {
  await build({
    entryPoints: [entry],
    outfile,
    bundle: true,
    format: "esm",
    platform: "node",
    packages: "external",
    logLevel: "silent",
  });
  return import(outfile + "?v=" + Date.now());
}

function paths(obj, prefix = "", acc = []) {
  for (const [k, v] of Object.entries(obj)) {
    const p = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) paths(v, p, acc);
    else acc.push(p);
  }
  return acc;
}

const srcEn = await loadTs(`${root}/src/i18n/en.ts`, "/tmp/src-en.mjs");
const srcAr = await loadTs(`${root}/src/i18n/ar.ts`, "/tmp/src-ar.mjs");
const depEn = JSON.parse(fs.readFileSync("/downloads/dict-V.json", "utf8"));
const depAr = JSON.parse(fs.readFileSync("/downloads/dict-Pe.json", "utf8"));

const sEn = new Set(paths(srcEn.en));
const dEn = new Set(paths(depEn));
console.log("source en keys", sEn.size, "deployed en keys", dEn.size);
console.log("\nONLY IN DEPLOYED (need to add):");
for (const k of dEn) if (!sEn.has(k)) console.log("  +", k);
console.log("\nONLY IN SOURCE (removed in deployed):");
for (const k of sEn) if (!dEn.has(k)) console.log("  -", k);

// value differences
const flat = (o, prefix = "", acc = {}) => {
  for (const [k, v] of Object.entries(o)) {
    const p = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) flat(v, p, acc);
    else acc[p] = v;
  }
  return acc;
};
const fSrc = flat(srcEn.en);
const fDep = flat(depEn);
const changed = Object.keys(fDep).filter((k) => fSrc[k] !== undefined && String(fSrc[k]) !== String(fDep[k]));
console.log("\nCHANGED VALUES:", changed.length);
for (const k of changed) {
  console.log(`  ${k}\n    src: ${String(fSrc[k]).slice(0, 140)}\n    dep: ${String(fDep[k]).slice(0, 140)}`);
}

const arChanged = Object.keys(flat(depAr)).filter((k) => {
  const f = flat(srcAr.ar);
  return f[k] !== undefined && String(f[k]) !== String(flat(depAr)[k]);
});
console.log("\nAR CHANGED:", arChanged.length);
