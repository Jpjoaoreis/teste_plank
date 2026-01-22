import legacy from "@vitejs/plugin-legacy";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import viteEslint from "vite-plugin-eslint";
import viteStylelint from "vite-plugin-stylelint";
import svgr from "vite-plugin-svgr";
import type { UserConfigFn, UserConfig } from "vite";

const defineConfig: UserConfigFn = () => {
  const config: UserConfig = {
    plugins: [
      react(),
      tsconfigPaths(),
      legacy(),
      // viteEslint(),
      // viteStylelint({
      //   exclude: "/windicss|node_modules/",
      // }),
      svgr(),
    ],
    server: {
      host: "0.0.0.0", // Allow remote access
      port: 5173, // Default Vite port
    },
    // Use /tmp for cache in Docker to avoid EXDEV cross-device link errors
    cacheDir: process.env.DOCKER === "true" ? "/tmp/vite" : "node_modules/.vite",
    optimizeDeps: {
      force: false, // Set to true if you need to force re-optimization
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            react: ["react"],
            "react-dom": ["react-dom"],
          },
        },
      },
    },
  };
  return config;
};

export default defineConfig;
