import { createRouter as createTanstackRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";

// routeTree.gen.ts is generated automatically by the TanStack Start Vite
// plugin the first time you run `npm run dev` or `npm run build` — it does
// not exist in source control. See README.md.
export function createRouter() {
  return createTanstackRouter({
    routeTree,
    defaultPreload: "intent",
    scrollRestoration: true,
  });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof createRouter>;
  }
}
