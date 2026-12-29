import { existsSync } from "node:fs";
import { defineConfig } from "@playwright/test";

// Load .env.local so tests know whether Supabase is set up.
if (existsSync(".env.local")) process.loadEnvFile(".env.local");

const size = (width: number, height: number) => ({
  name: String(width),
  use: { viewport: { width, height } },
});

export default defineConfig({
  testDir: "tests/e2e",
  use: { baseURL: "http://localhost:3100", channel: "chrome" },
  projects: [size(375, 812), size(768, 1024), size(1440, 900)],
  // Tests run against the production build: run `npm run build` first.
  webServer: { command: "npm run start -- -p 3100", url: "http://localhost:3100" },
});
