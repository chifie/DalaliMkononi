import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    TanStackRouterVite(),
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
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
});
