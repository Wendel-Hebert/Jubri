import { defineConfig, devices } from "@playwright/test";

// Locally, use the installed Chrome. CI downloads its own Chromium.
const channel = process.env.CI ? undefined : "chrome";

export default defineConfig({
  testDir: "tests/e2e",
  // Each test has its own browser storage, so they can run side by side.
  fullyParallel: true,
  // The development server compiles pages on demand, which can be slow.
  timeout: 60_000,
  workers: 2,
  use: { baseURL: "http://localhost:3000", trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"], channel } }],
  webServer: {
    command: process.env.CI ? "npm run start" : "npm run dev",
    url: "http://localhost:3000",
    reuseExistingServer: !process.env.CI,
  },
});
