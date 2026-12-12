import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./scripts/visual",
  outputDir: "./test-results/visual",
  snapshotPathTemplate: "{testDir}/baselines/{platform}/{arg}{ext}",
  updateSnapshots: "none",
  workers: 1,
  use: {
    browserName: "chromium",
    baseURL: "http://127.0.0.1:6173",
    viewport: { width: 1080, height: 900 },
    deviceScaleFactor: 1,
    locale: "en-US",
    colorScheme: "light",
  },
  webServer: {
    command:
      "npm run build-storybook && vite preview --outDir .storybook-out --host 127.0.0.1 --port 6173 --strictPort",
    url: "http://127.0.0.1:6173/index.json",
    timeout: 120_000,
  },
});
