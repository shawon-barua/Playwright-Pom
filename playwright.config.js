// @ts-check
const { defineConfig, devices } = require('@playwright/test');
const { getEnvConfig } = require('./helpers/core/env');

const env = getEnvConfig();

module.exports = defineConfig({
  testDir: './tests',
  outputDir: env.outputDir,
  fullyParallel: true,
  forbidOnly: env.isCI,
  retries: env.isCI ? 2 : 0,
  workers: env.workers,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],
  use: {
    baseURL: env.baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'on-first-retry',
  },
  webServer: {
    command: 'node sample-automation-website/server.js',
    url: `${env.baseURL}/health`,
    reuseExistingServer: !env.isCI,
    timeout: 30_000,
    env: {
      PORT: String(env.port),
    },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
