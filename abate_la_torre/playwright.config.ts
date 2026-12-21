import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://localhost:4378';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL,
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'Desktop Chrome', use: { ...devices['Desktop Chrome'], channel: process.env['PLAYWRIGHT_CHANNEL'] } },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 7'], channel: process.env['PLAYWRIGHT_CHANNEL'] },
    },
  ],
  webServer: {
    command: 'npm start -- --port 4378',
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
