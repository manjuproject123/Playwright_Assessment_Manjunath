import { Page } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';

const SCREENSHOT_DIR = path.resolve(__dirname, '../screenshots');

/**
 * Capture full-page screenshot and save it to screenshots/ folder.
 * Returns the absolute path of the saved screenshot.
 */
export async function takeScreenshot(page: Page, testName: string): Promise<string> {
  if (!fs.existsSync(SCREENSHOT_DIR)) {
    fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
  }
  
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const cleanTestName = testName.replace(/[^a-zA-Z0-9]/g, '_');
  const filePath = path.join(SCREENSHOT_DIR, `${timestamp}_${cleanTestName}.png`);
  
  await page.screenshot({ path: filePath, fullPage: true });
  return filePath;
}
