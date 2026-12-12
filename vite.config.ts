import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { contactApiPlugin } from "./server/vite-contact-middleware";

// https://vitejs.dev/config/
export default defineConfig({
  // Set VITE_BASE=/repo-name/ for GitHub Pages project sites; defaults to /
  base: process.env.VITE_BASE || "/",
  server: {
    host: "127.0.0.1",
    port: 8080,
  },
  plugins: [react(), contactApiPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes("node_modules/react/") ||
            id.includes("node_modules/react-dom/") ||
            id.includes("node_modules/react-router")
          ) {
            return "vendor-react";
          }
          if (
            id.includes("node_modules/@radix-ui/") ||
            id.includes("node_modules/lucide-react/") ||
            id.includes("node_modules/sonner/")
          ) {
            return "vendor-ui";
          }
          return undefined;
        },
      },
    },
  },
});
