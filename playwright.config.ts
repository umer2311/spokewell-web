import { defineConfig } from "@playwright/test";

const port = 3000;

export default defineConfig({
  testDir: "tests/e2e",
  snapshotPathTemplate: "test-results-baseline/{arg}{ext}",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  workers: 2,
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL: `http://localhost:${port}`, trace: "retain-on-failure" },
  webServer: process.env.EXTERNAL_SERVER ? undefined : { command: "pnpm start", port, env: { MAIL_TRANSPORT: "test" }, reuseExistingServer: !process.env.CI },
});
