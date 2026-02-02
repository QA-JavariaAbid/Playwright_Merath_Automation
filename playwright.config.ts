import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Default to QA if ENV is not set
const ENV = process.env.ENV || 'qa';

// Load the corresponding .env file
dotenv.config({ path: path.resolve('/home/umair/Desktop/Tarekat-SQA-Automation/.env.' + ENV) });
console.log(`✅ Loaded BASE_URL for ${ENV.toUpperCase()}:`, process.env.TRKT_QA_FE_URL);

// dotenv.config({ path: path.resolve('/home/umair/Desktop/Tarekat-SQA-Automation/.env') });

// console.log("✅ Loaded BASE URL:", process.env.TRKT_QA_FE_URL);
// dotenv.config();

// Centralized timeout value used across the test suite (150 seconds)
const DEFAULT_TIMEOUT_MS =  3 * 60 * 1000;

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// require('dotenv').config();

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './playwright',
  globalSetup: 'playwright/pages/utils/globalSetup.ts',
  globalTeardown: 'playwright/pages/utils/globalTeardown.ts',
  testMatch:'*spec.ts',
  /* Run tests in files in parallel */
  fullyParallel: false,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Timeout per test */
  timeout: DEFAULT_TIMEOUT_MS,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : 1,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  //reporter: 'html',
  reporter: [
    [
      'allure-playwright',
      {
        outputFolder: 'allure-results',
        detail: true,
        suiteTitle: false,
      },
    ],
    ['html', { open: 'never' }],
  ],
  expect: {
    timeout: DEFAULT_TIMEOUT_MS,
  },
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    actionTimeout: DEFAULT_TIMEOUT_MS, // timeout for actions like click, type, etc.
    navigationTimeout: DEFAULT_TIMEOUT_MS,
    // Automatically use the full screen size provided by the OS
    viewport: null,
    headless: true,
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'https://merathdcstg.moj.gov.sa/',
    baseURL: process.env.TRKT_QA_FE_URL,

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'Google Chrome',
      use: {
        channel: 'chrome',
        // Run headed locally but use headless mode in CI where no X server is
        // available. This prevents browser launch failures on GitHub Actions.
        headless: process.env.CI ? true : false,
        viewport: null,
        launchOptions: {
          args: ['--start-maximized']
        },
        permissions: ['clipboard-read', 'clipboard-write']
      },
    }
    // {
    //   name: 'Firefox',
    //   use: {
    //     ...devices['Desktop Firefox'],
    //     headless: true
    //   },
    // },
    // {
    //   name: 'Safari',
    //   use: {
    //     ...devices['Desktop Safari'],
    //     headless: true
    //   },
    // },
    // {
    //   name: 'Microsoft Edge',
    //   use: {
    //     ...devices['Desktop Edge'],
    //     channel: 'msedge',
    //     headless: true
    //   },
    // },
    // {
    //   name: 'Internet Explorer',
    //   use: {
    //     browserName: 'chromium',
    //     channel: 'msedge',
    //     headless: true,
    //     launchOptions: {
    //       args: ['--ie-mode']
    //     }
    //   },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://127.0.0.1:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

// Web Cookies 
// Web cache 
// Web Content

