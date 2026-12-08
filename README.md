# Mahmoud Ali — Portfolio 2027

Independent portfolio web application for **Mahmoud Ali** (Generative AI Engineer & Creative Technologist), built with React, TypeScript, Vite, and Tailwind CSS.

## Tech Stack

- **Framework:** React 18 + TypeScript
- **Build Tool:** Vite 5 (`@vitejs/plugin-react-swc`)
- **Styling:** Tailwind CSS 3 + Radix UI primitives + Lucide React
- **Routing:** React Router 6
- **Typography:** Self-hosted `@fontsource/space-grotesk` & `@fontsource/dm-sans`

## Prerequisites

- Node.js `>= 20`
- npm `>= 10`

## Local Development

```bash
# 1. Install dependencies deterministically from package-lock.json
npm ci

# 2. Start development server (http://localhost:8080)
npm run dev
```

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server on port `8080` |
| `npm run build` | Build production static bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run TypeScript type verification (`tsc --noEmit`) |
| `npm run lint` | Run ESLint across the repository |
| `npm test` | Run automated unit, smoke, accessibility, and reduced-motion tests |

## Project Structure

```text
├── public/
│   ├── images/portrait/     # Local self-hosted portrait image
│   ├── favicon.ico
│   └── robots.txt
├── assets-archive/          # Preserved original non-public media assets
├── docs/                    # Engineering audit, architecture, and phase reports
├── src/
│   ├── components/          # Portfolio sections, shared primitives, ErrorBoundary
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Portfolio data and utilities
│   └── pages/               # Route views
├── index.html
├── tailwind.config.ts
└── vite.config.ts
```

## Engineering Documentation

All audit, architecture, content verification, and roadmap documents live under [`docs/`](./docs/):

- [Project Audit](./docs/PROJECT_AUDIT.md)
- [Technical Architecture](./docs/TECHNICAL_ARCHITECTURE.md)
- [Project Data Audit](./docs/PROJECT_DATA_AUDIT.md)
- [Content Verification Required](./docs/CONTENT_VERIFICATION_REQUIRED.md)
- [Asset Inventory](./docs/ASSET_INVENTORY.md)
- [Lovable Removal Plan](./docs/LOVABLE_REMOVAL_PLAN.md)
- [Hosting Comparison](./docs/HOSTING_COMPARISON.md)
- [Implementation Plan](./docs/IMPLEMENTATION_PLAN.md)
- [Known Issues](./docs/KNOWN_ISSUES.md)
