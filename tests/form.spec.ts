import { test, expect } from '@playwright/test';
import { FormPage } from '../pages/FormPage';
import { db } from '../utils/db';
import { takeScreenshot } from '../utils/screenshot';
import { Logger } from '../utils/logger';

test.describe('Question 2 - Text Box Automation', () => {
  let formPage: FormPage;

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

  test('User can fill and submit Text Box form using DB test data', async ({ page }) => {
    Logger.info('Starting Question 2 - Text Box Automation');
    formPage = new FormPage(page);

    // 1. Read test data from PostgreSQL
    Logger.info('Retrieving test data from PostgreSQL employees table...');
    const employee = await db.getRandomEmployee();
    if (!employee) {
      throw new Error('No employee records found in database. Please run seed script.');
    }
    const fullName = `${employee.first_name} ${employee.last_name}`;
    const email = employee.email;
    const currentAddress = employee.current_address || 'Default Current Address';
    const permanentAddress = employee.permanent_address || 'Default Permanent Address';

    Logger.info(`Retrieved test data - Name: ${fullName}, Email: ${email}`);

    // 2. Open browser, Navigate URL
    Logger.info('Navigating to DemoQA TextBox form page...');
    await formPage.navigate();

    // 3. Fill fields, Submit
    Logger.info('Filling form details and submitting...');
    await formPage.fillForm(fullName, email, currentAddress, permanentAddress);
    await formPage.submit();

    // 4. Verify output values
    Logger.info('Verifying displayed output fields matches submitted values...');
    await formPage.verifyOutput(fullName, email, currentAddress, permanentAddress);

    // 5. Take Screenshot
    Logger.info('Capturing successful text box form submission screenshot...');
    const screenshotPath = await takeScreenshot(page, 'demoqa_textbox_success');
    Logger.info(`Screenshot saved to: ${screenshotPath}`);
  });
});
