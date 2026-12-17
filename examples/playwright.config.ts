import { defineConfig, devices } from '@playwright/test';

/**
 * Example tests for the Sauce Demo lab.
 * One worker on purpose: Sauce Demo is a shared public site, so keep the load light.
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.SAUCE_DEMO_URL ?? 'https://www.saucedemo.com',
    // Sauce Demo marks elements with data-test="...", so getByTestId() reads that attribute.
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
