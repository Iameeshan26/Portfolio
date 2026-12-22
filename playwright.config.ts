import { defineConfig, devices } from '@playwright/test';

const production = process.env.TEST_PRODUCTION === '1';
const baseURL = production ? 'http://127.0.0.1:4178/portfolio/' : 'http://127.0.0.1:5186/';
export default defineConfig({
 testDir: './e2e',
 fullyParallel: false,
 use: {
  baseURL,
  launchOptions: process.env.CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.CHROMIUM_EXECUTABLE_PATH } : {},
  trace: 'retain-on-failure',
 },
 webServer: {
  command: production ? 'npm run preview -- --port 4178 --strictPort' : 'npm run dev -- --port 5186 --strictPort',
  url: baseURL,
  reuseExistingServer: false,
 },
 projects: [
  {name: 'desktop', use: {...devices['Desktop Chrome'], viewport: {width: 1440, height: 900}}},
  {name: 'mobile', use: {...devices['iPhone 13'], defaultBrowserType: 'chromium'}},
 ],
});
