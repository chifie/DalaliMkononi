// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    logLevel: "error",
    build: {
      rollupOptions: {
        onwarn(warning, defaultHandler) {
          const id = warning.id ?? "";
          const message = warning.message ?? "";
          const isDependencyWarning =
            id.includes("/node_modules/") || message.includes("node_modules/");
          if (
            isDependencyWarning &&
            (warning.code === "MODULE_LEVEL_DIRECTIVE" || warning.code === "UNUSED_EXTERNAL_IMPORT")
          ) {
            return;
          }

          defaultHandler(warning);
        },
      },
    },
  },
  // Force the Vercel preset when building outside a Lovable context (e.g. on Vercel CI).
  // Inside a Lovable build this is ignored and Cloudflare is used.
  nitro: {
    preset: "vercel",
  },
});
