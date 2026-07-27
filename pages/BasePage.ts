import { Page, Locator, expect } from '@playwright/test';
import { takeScreenshot } from '../utils/screenshot';
import { Logger } from '../utils/logger';
import { TIMEOUTS } from '../utils/constants';

/**
 * BasePage
 * Abstract base class that every Page Object inherits from.
 * Provides reusable, logged wrappers for common Playwright actions,
 * eliminating boilerplate across page files.
 */
export class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Click a visible locator.
   */
  async click(locator: Locator, description = ''): Promise<void> {
    Logger.info(`Clicking: ${description || locator.toString()}`);
    await expect(locator).toBeVisible({ timeout: TIMEOUTS.DEFAULT });
    await locator.click();
  }

  /**
   * Fill a visible input with text.
   */
  async fill(locator: Locator, text: string, description = ''): Promise<void> {
    Logger.info(`Filling "${description || locator.toString()}" with: ${text}`);
    await expect(locator).toBeVisible({ timeout: TIMEOUTS.DEFAULT });
    await locator.fill(text);
  }

  /**
   * Wait for the page DOM to be fully loaded.
   */
  async waitForPage(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }

  /**
   * Scroll an element into view and click it (avoids ad-overlay interception).
   */
  async scrollAndClick(locator: Locator, description = ''): Promise<void> {
    Logger.info(`Scroll & Click: ${description || locator.toString()}`);
    await locator.scrollIntoViewIfNeeded();
    await locator.click();
  }

  /**
   * Capture and return path of a full-page screenshot.
   */
  async captureScreenshot(name: string): Promise<string> {
    const path = await takeScreenshot(this.page, name);
    Logger.info(`Screenshot saved: ${path}`);
    return path;
  }

  /**
   * Assert that visible text on the page contains the expected string.
   */
  async assertText(locator: Locator, expected: string): Promise<void> {
    await expect(locator).toContainText(expected, { timeout: TIMEOUTS.DEFAULT });
  }
}
