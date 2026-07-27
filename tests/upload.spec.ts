import { test, expect } from '@playwright/test';
import { UploadPage } from '../pages/UploadPage';
import { db } from '../utils/db';
import { takeScreenshot } from '../utils/screenshot';
import { Logger } from '../utils/logger';
import * as path from 'path';

test.describe('Question 5 - File Upload', () => {
  let uploadPage: UploadPage;

  test.afterEach(async ({ page }, testInfo) => {
    const durationMs = testInfo.duration;
    const status = testInfo.status || 'failed';
    const testName = testInfo.title;
    const browserName = testInfo.project.name;

    try {
      await db.insertExecutionHistory(testName, status, durationMs, browserName);
      Logger.success(`Successfully logged test execution history for: ${testName} (${browserName})`);
    } catch (error) {
      Logger.error(`Failed to log execution history for: ${testName}`, error);
    }
  });

  test('User can upload a file and verify its uploaded filename', async ({ page }) => {
    Logger.info('Starting Question 5 - File Upload Automation');
    uploadPage = new UploadPage(page);

    // Resolve path of sample.pdf in test-data/
    const filePath = path.resolve(__dirname, '../test-data/sample.pdf');
    const fileName = path.basename(filePath);
    Logger.info(`Target upload file path: ${filePath}`);

    // 1. Open browser, Navigate URL
    Logger.info('Navigating to Herokuapp File Upload page...');
    await uploadPage.navigate();

    // 2. Upload file
    Logger.info(`Selecting file "${fileName}" for upload...`);
    await uploadPage.selectFile(filePath);

    // 3. Click Upload
    Logger.info('Clicking upload button...');
    await uploadPage.clickUpload();

    // 4. Verify Uploaded Filename
    Logger.info(`Verifying uploaded filename equals "${fileName}"...`);
    await uploadPage.verifyUploadedFileName(fileName);

    // 5. Capture screenshot
    Logger.info('Capturing upload success screenshot...');
    const screenshotPath = await takeScreenshot(page, 'herokuapp_upload_success');
    Logger.info(`Screenshot saved to: ${screenshotPath}`);
  });
});
