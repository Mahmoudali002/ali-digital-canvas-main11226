import fs from "node:fs";
import path from "node:path";

const dist = path.join(process.cwd(), "dist");
const base = (process.env.VITE_BASE || "/").replace(/\/+$/, "");
const site = (process.env.SITE_URL || "").trim().replace(/\/+$/, "");

// 1. GitHub Pages has no rewrite rules: serve the app from 404.html so deep links work.
fs.copyFileSync(path.join(dist, "index.html"), path.join(dist, "404.html"));

// 2. Absolute social-preview image URLs (WhatsApp, Facebook and others need them).
if (site) {
  for (const file of ["index.html", "404.html"]) {
    const p = path.join(dist, file);
    fs.writeFileSync(p, fs.readFileSync(p, "utf8").replace(/content="\/og\//g, `content="${site}/og/`));
  }
}

// 3. Web app manifest paths under the base path.
const manifestPath = path.join(dist, "site.webmanifest");
if (fs.existsSync(manifestPath) && base) {
  const m = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  m.start_url = `${base}/en/`;
  m.icons = (m.icons || []).map((i) => ({ ...i, src: `${base}${i.src}` }));
  fs.writeFileSync(manifestPath, JSON.stringify(m, null, 2));
}
console.log(`postbuild: 404.html created (base "${base || "/"}")`);
