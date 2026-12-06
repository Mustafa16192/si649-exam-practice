import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/browser",
  timeout: 120000,
  fullyParallel: false,
  use: {
    baseURL: "http://127.0.0.1:5174/si649-exam-practice/",
    browserName: "chromium",
    channel:
      process.env.PLAYWRIGHT_CHANNEL === "chromium" ? undefined : "chrome",
    trace: "retain-on-failure",
  },
  reporter: [["list"], ["html", { open: "never" }]],
  webServer: {
    command: "npm run build && npm run preview -- --port 5174",
    url: "http://127.0.0.1:5174/si649-exam-practice/",
    reuseExistingServer: false,
  },
});
