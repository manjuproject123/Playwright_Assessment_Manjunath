import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { BASE_URLS } from '../utils/constants';

export interface EmployeeData {
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  salary: number;
  department: string;
}

export class WebTablePage extends BasePage {
  readonly addButton: Locator;
  readonly searchInput: Locator;
  readonly tableRows: Locator;

  // Form locators
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly ageInput: Locator;
  readonly salaryInput: Locator;
  readonly departmentInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.addButton = page.locator('#addNewRecordButton');
    this.searchInput = page.locator('#searchBox');
    // DemoQA now uses a standard HTML <table> — rows are <tbody tr>
    this.tableRows = page.locator('tbody tr');

    this.firstNameInput = page.locator('#firstName');
    this.lastNameInput = page.locator('#lastName');
    this.emailInput = page.locator('#userEmail');
    this.ageInput = page.locator('#age');
    this.salaryInput = page.locator('#salary');
    this.departmentInput = page.locator('#department');
    this.submitButton = page.locator('#submit');
  }

  /**
   * Navigate to the Web Tables page.
   */
  async navigate(): Promise<void> {
    await this.page.goto(BASE_URLS.WEB_TABLES);
    await expect(this.addButton).toBeVisible();
  }

  /**
   * Add a new employee record.
   */
  async addRecord(employee: EmployeeData): Promise<void> {
    await this.addButton.click();
    await expect(this.firstNameInput).toBeVisible();

    await this.firstNameInput.fill(employee.firstName);
    await this.lastNameInput.fill(employee.lastName);
    await this.emailInput.fill(employee.email);
    await this.ageInput.fill(employee.age.toString());
    await this.salaryInput.fill(employee.salary.toString());
    await this.departmentInput.fill(employee.department);

    await this.submitButton.click();
    // Wait for form modal to close
    await expect(this.firstNameInput).not.toBeVisible();
  }

  /**
   * Search for a record.
   */
  async searchRecord(query: string): Promise<void> {
    await this.searchInput.clear();
    await this.searchInput.fill(query);
    // Give a short delay for filtering to apply
    await this.page.waitForTimeout(500);
  }

  /**
   * Verify if a record exists in the table based on a unique cell value (e.g. email).
   */
  async verifyRecordExists(email: string, expectedDetails?: Partial<EmployeeData>): Promise<void> {
    const row = this.page.locator('tbody tr', { hasText: email });
    await expect(row.first()).toBeVisible();

    if (expectedDetails) {
      if (expectedDetails.firstName) {
        await expect(row).toContainText(expectedDetails.firstName);
      }
      if (expectedDetails.lastName) {
        await expect(row).toContainText(expectedDetails.lastName);
      }
      if (expectedDetails.age) {
        await expect(row).toContainText(expectedDetails.age.toString());
      }
      if (expectedDetails.salary) {
        await expect(row).toContainText(expectedDetails.salary.toString());
      }
      if (expectedDetails.department) {
        await expect(row).toContainText(expectedDetails.department);
      }
    }
  }

  /**
   * Edit an existing employee record.
   */
  async editRecord(email: string, newDetails: Partial<EmployeeData>): Promise<void> {
    const row = this.page.locator('tbody tr', { hasText: email });
    const editButton = row.locator('span[title="Edit"]');
    await expect(editButton).toBeVisible();
    await editButton.click();

    await expect(this.firstNameInput).toBeVisible();

    if (newDetails.firstName) await this.firstNameInput.fill(newDetails.firstName);
    if (newDetails.lastName) await this.lastNameInput.fill(newDetails.lastName);
    if (newDetails.email) await this.emailInput.fill(newDetails.email);
    if (newDetails.age) await this.ageInput.fill(newDetails.age.toString());
    if (newDetails.salary) await this.salaryInput.fill(newDetails.salary.toString());
    if (newDetails.department) await this.departmentInput.fill(newDetails.department);

    await this.submitButton.click();
    await expect(this.firstNameInput).not.toBeVisible();
  }

  /**
   * Delete an employee record.
   */
  async deleteRecord(email: string): Promise<void> {
    const row = this.page.locator('tbody tr', { hasText: email });
    const deleteButton = row.locator('span[title="Delete"]');
    await expect(deleteButton).toBeVisible();
    await deleteButton.click();
  }

  /**
   * Verify that a record has been deleted from the table.
   */
  async verifyRecordDeleted(email: string): Promise<void> {
    // After deletion, no row with this email should remain in the table
    const row = this.page.locator('tbody tr', { hasText: email });
    await expect(row).toHaveCount(0);
  }
}
