import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,

  use: {
    baseURL: "https://www.teveo.com",
    browserName: "webkit",
    viewport: { width: 1280, height: 800 },
    headless: true,
  },
});
