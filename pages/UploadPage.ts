import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { BASE_URLS } from '../utils/constants';

export class UploadPage extends BasePage {
  readonly fileInput: Locator;
  readonly uploadButton: Locator;
  readonly uploadedFilesHeader: Locator;
  readonly uploadedFilesName: Locator;

  constructor(page: Page) {
    super(page);
    this.fileInput = page.locator('#file-upload');
    this.uploadButton = page.locator('#file-submit');
    this.uploadedFilesHeader = page.locator('h3:has-text("File Uploaded!")');
    this.uploadedFilesName = page.locator('#uploaded-files');
  }

  /**
   * Navigate to the File Upload page.
   */
  async navigate(): Promise<void> {
    await this.page.goto(BASE_URLS.UPLOAD);
    await expect(this.fileInput).toBeVisible();
  }

  /**
   * Set the file in the input.
   */
  async selectFile(filePath: string): Promise<void> {
    await this.fileInput.setInputFiles(filePath);
  }

  /**
   * Submit the upload.
   */
  async clickUpload(): Promise<void> {
    await this.uploadButton.click();
    await expect(this.uploadedFilesHeader).toBeVisible();
  }

  /**
   * Verify the name of the uploaded file matches the expected filename.
   */
  async verifyUploadedFileName(expectedName: string): Promise<void> {
    await expect(this.uploadedFilesName).toBeVisible();
    const uploadedName = await this.uploadedFilesName.textContent();
    expect(uploadedName?.trim()).toBe(expectedName);
  }
}
