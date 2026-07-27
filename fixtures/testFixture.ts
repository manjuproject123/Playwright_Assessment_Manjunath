/**
 * testFixture.ts
 * Custom Playwright test fixture that extends the base test.
 * Wires up shared utilities (db, logger, screenshot) as automatic fixtures
 * so every test gets a consistent, pre-configured environment.
 *
 * Usage: import { test, expect } from '../fixtures/testFixture';
 */
import { test as base } from '@playwright/test';
import { db } from '../utils/db';
import { Logger } from '../utils/logger';
import { takeScreenshot } from '../utils/screenshot';

// Declare custom fixture types
type CustomFixtures = {
  /** Pre-configured database helper */
  db: typeof db;
  /** Structured logger */
  logger: typeof Logger;
  /** Screenshot utility – call with (page, name) */
  takeScreenshot: typeof takeScreenshot;
};

export const test = base.extend<CustomFixtures>({
  db: async ({ }, use) => {
    await use(db);
  },

  logger: async ({ }, use) => {
    await use(Logger);
  },

  takeScreenshot: async ({ }, use) => {
    await use(takeScreenshot);
  },
});

export { expect } from '@playwright/test';
