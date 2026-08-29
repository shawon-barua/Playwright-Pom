import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    headless: false, // Must be false to see the browser
    launchOptions: {
      slowMo: 50000,   // Delays every action by 1000ms (1 second)
    },
  },
});
