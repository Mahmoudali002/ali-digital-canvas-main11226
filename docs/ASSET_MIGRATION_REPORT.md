# Asset Migration Report (Phase 1A)

**Executed In:** Commit `d25d434` (`chore: migrate portrait to public/images and archive original uploads`)  
**Policy Compliance:** Zero original images lost; zero portrait substitutions; SHA-256 verified before and after every migration; pre-audit ZIP backup (`backups/ali-digital-canvas-pre-audit-backup-2026-12-08.zip`) and Git tag `pre-audit-baseline` preserved intact.

---

## 1. Asset Migration & SHA-256 Verification Ledger

| Original Path | New Path | Dimensions | Size | SHA-256 Hash (Full) | Publicly Served? | Verification Result |
| :--- | :--- | :---: | :---: | :--- | :---: | :---: |
| `./mahmoud-about.jpg` | `public/images/portrait/mahmoud-about.jpg` | `896 × 1200` | `606,629 B` | `0B060C955D1C1D34C043E157821B453E32E103C0AED076922C2593FBA6E77547` | **Yes** (`/images/portrait/mahmoud-about.jpg`) | `MATCH=True` (100% Git rename) |
| `public/lovable-uploads/404d7c76-4e3a-4b7f-b363-9a4756373546.png` | `assets-archive/portraits/mahmoud-portrait-alt.png` | `768 × 1024` | `625,569 B` | `F7925C3D7718FF11D563DA9E5FCF7B340D628EFFF0EBD296E386F4990A80F164` | **No** (archived outside `public/`) | `MATCH=True` (100% Git rename) |
| `public/lovable-uploads/b492fd2f-bf72-4eb8-952e-a619a2158d87.png` | *(Deduplicated — identical to `404d7c76-...png`)* | `768 × 1024` | `625,569 B` | `F7925C3D7718FF11D563DA9E5FCF7B340D628EFFF0EBD296E386F4990A80F164` | **No** | Confirmed identical SHA-256 before removing duplicate |
| `public/lovable-uploads/e0fb95c5-2109-4682-b0ad-50ee2592f2e5.png` | `assets-archive/creative/pastel-pier-3d-unattributed.png` | `1408 × 768` | `1,466,437 B` | `A9B54AB3966CB6FCA186B0643C5D990770A65697666550EE58A4DCA97C9F89E2` | **No** (archived pending project attribution) | `MATCH=True` (100% Git rename) |
| `src/assets/mahmoud-about.jpg.asset.json` | *(Deleted — broken Lovable R2 proxy metadata)* | N/A | `392 B` | N/A | **No** | Replaced by direct local `/images/portrait/mahmoud-about.jpg` path |
| `public/placeholder.svg` | *(Deleted — unused default Lovable SVG)* | `1200 × 1200` | `3,253 B` | N/A | **No** | Confirmed `0` code references before removal |

---

## 2. Code & Build Verification

- **`src/lib/portfolio-data.ts`:** Removed `import aboutAsset from "@/assets/mahmoud-about.jpg.asset.json"` and set `PERSONAL.avatar = "/images/portrait/mahmoud-about.jpg"`.
- **`src/components/portfolio/About.tsx`:** Added explicit `width={896} height={1200} decoding="async"` on the portrait `<img>` to prevent layout shift (CLS).
- **`dist/` Impact:**
  - `dist/lovable-uploads/` no longer exists (`-2.59 MB` unreferenced PNG bloat removed from production output).
  - `dist/images/portrait/mahmoud-about.jpg` is emitted cleanly (`606,629` bytes, SHA-256 `0B060C955D1C1D34...`).
  - Live `vite preview` verification returned `HTTP 200`, `Content-Type: image/jpeg`, `606,629` bytes.
- **Archive Documentation:** Created [assets-archive/README.md](../assets-archive/README.md) documenting both preserved non-public originals and their SHA-256 hashes.

---

## 3. Remaining Media Actions Deferred to Phase 2

1. Convert `mahmoud-about.jpg` (and any promoted archived assets) into optimized WebP/AVIF derivatives alongside JPEG fallbacks.
2. Replace the `25` external Unsplash placeholder URLs in `src/lib/portfolio-data.ts` with real project screenshots and original Creative AI visuals once content verification is provided.
3. Add a custom `1200 × 630` Open Graph / Twitter share card (`public/og/`) and modern SVG/PNG favicon + `site.webmanifest`.
4. Add a self-hosted PDF CV under `public/downloads/` to eliminate dependency on the Google Drive viewer link.
