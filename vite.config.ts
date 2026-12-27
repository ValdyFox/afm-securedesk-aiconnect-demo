import { defineConfig } from "vite";
import tsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { cloudflare } from "@cloudflare/vite-plugin";

// Dev: `npm run dev` (Vite dev server). Deploy target: Cloudflare Workers via `npm run deploy`.
export default defineConfig({
  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    tanstackStart({ customViteReactPlugin: true }),
    react(),
    cloudflare({ viteEnvironment: { name: "ssr" } }),
  ],
  // `cloudflare:workers` is a virtual module the Workers runtime provides at
  // request time (see src/server/leads.ts) — bundlers must not try to
  // resolve it statically.
  ssr: {
    external: ["cloudflare:workers"],
  },
  build: {
    rollupOptions: {
      external: ["cloudflare:workers"],
    },
  },
});
