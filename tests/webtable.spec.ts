import { test, expect } from '@playwright/test';
import { WebTablePage, EmployeeData } from '../pages/WebTablePage';
import { db } from '../utils/db';
import { takeScreenshot } from '../utils/screenshot';
import { Logger } from '../utils/logger';

test.describe('Question 4 - Web Table CRUD', () => {
  let webTablePage: WebTablePage;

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

  test('Perform CRUD operations on Web Table using database employee records', async ({ page }) => {
    Logger.info('Starting Question 4 - Web Table CRUD Automation');
    webTablePage = new WebTablePage(page);

    // 1. Read employee data from PostgreSQL
    Logger.info('Fetching seed employee data (Jane Smith) from PostgreSQL...');
    const dbEmployee = await db.getEmployeeByEmail('jane.smith@example.com');
    if (!dbEmployee) {
      throw new Error('Seed employee "jane.smith@example.com" not found in database. Please run seed script.');
    }

    const employee: EmployeeData = {
      firstName: dbEmployee.first_name,
      lastName: dbEmployee.last_name,
      email: dbEmployee.email,
      age: dbEmployee.age,
      salary: parseFloat(dbEmployee.salary),
      department: dbEmployee.department,
    };
    Logger.info(`Loaded employee: ${employee.firstName} ${employee.lastName} (${employee.email})`);

    // 2. Open browser, Navigate URL
    Logger.info('Navigating to DemoQA WebTables page...');
    await webTablePage.navigate();

    // 3. Insert new record
    Logger.info('Inserting new employee record into the web table...');
    await webTablePage.addRecord(employee);

    // 4. Verify Record is created (search first)
    Logger.info(`Searching and verifying employee record exists for email: ${employee.email}`);
    await webTablePage.searchRecord(employee.email);
    await webTablePage.verifyRecordExists(employee.email, employee);
    
    // Capture creation screenshot
    await takeScreenshot(page, 'webtable_crud_create_success');

    // 5. Update Record (change department and salary)
    const updatedDetails: Partial<EmployeeData> = {
      department: 'Engineering',
      salary: 95000,
    };
    Logger.info(`Updating employee department to ${updatedDetails.department} and salary to ${updatedDetails.salary}...`);
    await webTablePage.editRecord(employee.email, updatedDetails);

    // 6. Verify Update (search and verify details)
    Logger.info('Verifying employee details are updated successfully...');
    await webTablePage.searchRecord(employee.email);
    await webTablePage.verifyRecordExists(employee.email, {
      ...employee,
      ...updatedDetails,
    });
    
    // Capture update screenshot
    await takeScreenshot(page, 'webtable_crud_update_success');

    // 7. Delete Record
    Logger.info(`Deleting employee record with email: ${employee.email}...`);
    await webTablePage.deleteRecord(employee.email);

    // 8. Verify Deletion
    Logger.info('Verifying employee record is deleted from the table...');
    await webTablePage.searchRecord(employee.email);
    await webTablePage.verifyRecordDeleted(employee.email);

    // Capture final deletion screenshot
    const screenshotPath = await takeScreenshot(page, 'webtable_crud_delete_success');
    Logger.info(`Web table automation completed. Final screenshot saved: ${screenshotPath}`);
  });
});
