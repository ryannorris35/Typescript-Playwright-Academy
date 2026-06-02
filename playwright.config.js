// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 
/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  reporter: 'html',
  projects: [
    {
      name: 'chromium',
      use: { browserName: 'chromium', headless: false },
    },

  ],
  /* Run tests in parallel. */
});

