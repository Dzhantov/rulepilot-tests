import 'dotenv/config';
import { defineConfig, devices } from '@playwright/test';

const environments = {
  stage: process.env.STAGE_BASE_URL,
  prod: process.env.PROD_BASE_URL,
} as const;

const testEnv = process.env.TEST_ENV ?? 'stage';

if (testEnv !== 'stage' && testEnv !== 'prod') {
  throw new Error('TEST_ENV must be stage or prod.');
}

const baseURL = environments[testEnv]?.trim();

if (!baseURL) {
  throw new Error(`Missing base URL for environment: ${testEnv}`);
}

const isProduction = testEnv === 'prod';

export default defineConfig({
  testDir: './tests',
  testMatch: isProduction
    ? ['**/ui/landingPage.smoke.spec.ts']
    : '**/*.spec.ts',
  outputDir: './test-results',

  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : 2,

  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results', detail: false }],
  ],

  use: {
    baseURL,
    screenshot: 'only-on-failure',
    trace: 'off',
    video: 'off',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});