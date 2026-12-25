import { defineConfig, devices } from "@playwright/test";
import { consumerPort, galleryPort } from "./e2e/ports";

// a folder of e2e/ per component, each with ui, visual and consumer specs
const visual = "**/visual.spec.ts";

export default defineConfig({
  testDir: "e2e",
  // more browsers at once than this and they starve each other into timeouts
  workers: 4,
  snapshotPathTemplate: "{testDir}/__screenshots__/{arg}{ext}",
  use: { baseURL: `http://localhost:${galleryPort}` },
  projects: [
    { name: "chromium", use: devices["Desktop Chrome"], testIgnore: visual },
    { name: "firefox", use: devices["Desktop Firefox"], testIgnore: visual },
    { name: "webkit", use: devices["Desktop Safari"], testIgnore: visual },
    // touch and a narrow screen
    { name: "mobile", use: devices["iPhone 15"], testMatch: "**/ui.spec.ts" },
    { name: "visual", use: devices["Desktop Chrome"], testMatch: visual },
  ],
  webServer: [
    {
      command: `pnpm exec vite --mode test --port ${galleryPort} --strictPort`,
      url: `http://localhost:${galleryPort}/__ui.html`,
      reuseExistingServer: false,
    },
    {
      command: `node e2e/consumer/build.mjs && pnpm exec vite preview --outDir node_modules/.cache/consumer --port ${consumerPort} --strictPort`,
      url: `http://localhost:${consumerPort}`,
      reuseExistingServer: false,
    },
  ],
});
