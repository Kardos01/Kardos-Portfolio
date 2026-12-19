import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

// Site location is configured in `.env`:
//   VITE_BASE_PATH  -> "/Kardos-Portfolio/" on GitHub Pages, "/" on a custom domain
//   VITE_SITE_URL   -> absolute public URL, used for SEO / social preview tags
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");

  return {
    plugins: [react()],
    base: env.VITE_BASE_PATH || "/",
    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./client"),
      },
    },
    build: {
      // three.js is ~1 MB but is lazy-loaded after the page renders.
      chunkSizeWarningLimit: 1200,
    },
  };
});
