import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  // ParaBank is a shared public site that limits requests, so tests run one at a time.
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 10_000 },

  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    // The slash at the end is needed: page.goto('register.htm') is added to this URL.
    baseURL: 'https://parabank.parasoft.com/parabank/',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
