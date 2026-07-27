import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { db } from '../utils/db';
import { takeScreenshot } from '../utils/screenshot';
import { Logger } from '../utils/logger';

test.describe('Question 1 - Login Automation', () => {
  let loginPage: LoginPage;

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

  test('User can login successfully with database credentials', async ({ page }) => {
    Logger.info('Starting Question 1 - Login Automation');
    loginPage = new LoginPage(page);

    // 1. Retrieve credentials from PostgreSQL
    Logger.info('Fetching login user from PostgreSQL...');
    const user = await db.getLoginUser();
    if (!user) {
      throw new Error('No user data found in database. Please run seed script.');
    }
    Logger.info(`Retrieved user: ${user.username}`);

    // 2. Open browser, Navigate URL
    Logger.info('Navigating to Herokuapp login page...');
    await loginPage.navigate();

    // 3. Enter Username & Password, Click Login
    Logger.info('Entering credentials and submitting login...');
    await loginPage.login(user.username, user.password);

    // 4. Verify message "You logged into a secure area!"
    Logger.info('Verifying login success message and URL...');
    await loginPage.verifySuccessMessage('You logged into a secure area!');
    await expect(page).toHaveURL(/.*\/secure/);

    // 5. Capture screenshot
    Logger.info('Capturing successful login screenshot...');
    const screenshotPath = await takeScreenshot(page, 'herokuapp_login_success');
    Logger.info(`Screenshot saved to: ${screenshotPath}`);
  });
});
