/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Contact form relay endpoint (Cloudflare Worker). Empty = fall back to email handoff. */
  readonly VITE_CONTACT_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
