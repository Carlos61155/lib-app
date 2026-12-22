import { defineConfig } from "vite";
import path from "node:path";
import electron from "vite-plugin-electron/simple";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  if (mode === "demo") {
    process.env.LIBAPP_DEMO_MODE = "true";
  }

  return {
    plugins: [
      tsconfigPaths(),
      tailwindcss(),
      react(),
      electron({
        main: {
          entry: "electron/main.ts",
          vite: {
            build: {
              rollupOptions: {
                external: ["bcrypt", "better-sqlite3"],
              },
            },
          },
        },
        preload: {
          input: path.join(__dirname, "electron/preload.ts"),
        },
        renderer: process.env.NODE_ENV === "test" ? undefined : {},
      }),
    ],
  };
});
