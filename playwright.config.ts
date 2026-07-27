import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load environment variables from .env file
dotenv.config({ path: path.resolve(__dirname, '.env') });

export default defineConfig({
  testDir: './tests',
  globalSetup: require.resolve('./global-setup'),
  timeout: 45000, // 45 seconds timeout per test for slower VM/DB operations
  expect: {
    timeout: 10000,
  },
  fullyParallel: false, // Run sequentially to avoid DB lock/concurrency issues during table operations
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 1,
  workers: 1, // Keep workers to 1 to prevent simultaneous modifications to database
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }]
  ],
  use: {
    headless: process.env.HEADLESS !== 'false',
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
    actionTimeout: 15000,
    navigationTimeout: 20000,
    screenshot: 'on', // Capture screenshot for every test to meet the assessment criteria
    video: 'retain-on-failure',
    trace: 'on', // Keep trace for all tests to facilitate debug and submission requirements
  },
  projects: [
    {
      name: 'edge',
      use: {
        ...devices['Desktop Edge'],
        channel: 'msedge', // Use actual Edge
      },
    },
  ],
});
