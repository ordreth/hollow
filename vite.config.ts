import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// The gallery and the tests; the package itself is built by tsdown.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5173, strictPort: true },
  // `build:web`, the gallery as a site (wrangler.jsonc); web/ is copied next to it
  publicDir: "web",
  build: { outDir: "dist-web", rolldownOptions: { input: "__ui.html" } },
  // none of them is about speed, and on a busy machine the first render of a file takes more than the 5 s default
  // `css`: a stylesheet imported as text (`?raw`, what the gallery offers to copy) would be empty without it
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}"],
    testTimeout: 20_000,
    css: { include: [/\?raw$/] },
  },
});
