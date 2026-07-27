import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { BASE_URLS } from '../utils/constants';

export class FormPage extends BasePage {
  readonly fullNameInput: Locator;
  readonly emailInput: Locator;
  readonly currentAddressInput: Locator;
  readonly permanentAddressInput: Locator;
  readonly submitButton: Locator;

  // Output locators displayed after submit
  readonly outputContainer: Locator;
  readonly outputName: Locator;
  readonly outputEmail: Locator;
  readonly outputCurrentAddress: Locator;
  readonly outputPermanentAddress: Locator;

  constructor(page: Page) {
    super(page);
    this.fullNameInput = page.locator('#userName');
    this.emailInput = page.locator('#userEmail');
    this.currentAddressInput = page.locator('#currentAddress');
    this.permanentAddressInput = page.locator('#permanentAddress');
    this.submitButton = page.locator('#submit');

    this.outputContainer = page.locator('#output');
    this.outputName = page.locator('#output #name');
    this.outputEmail = page.locator('#output #email');
    this.outputCurrentAddress = page.locator('#output #currentAddress');
    this.outputPermanentAddress = page.locator('#output #permanentAddress');
  }

  /**
   * Navigate to the text box form page.
   */
  async navigate(): Promise<void> {
    await this.page.goto(BASE_URLS.TEXT_BOX);
    await expect(this.fullNameInput).toBeVisible();
  }

  /**
   * Fill standard Text Box form fields.
   */
  async fillForm(name: string, email: string, currentAddr: string, permanentAddr: string): Promise<void> {
    await this.fullNameInput.fill(name);
    await this.emailInput.fill(email);
    await this.currentAddressInput.fill(currentAddr);
    await this.permanentAddressInput.fill(permanentAddr);
  }

  /**
   * Submit the form and handle potential overlay/scroll issues.
   */
  async submit(): Promise<void> {
    // Scroll submit button into view to avoid standard demoqa ad banner overlays
    await this.submitButton.scrollIntoViewIfNeeded();
    await this.submitButton.click();
  }

  /**
   * Verify all submitted fields match the values displayed in the output section.
   */
  async verifyOutput(expectedName: string, expectedEmail: string, expectedCurrentAddr: string, expectedPermanentAddr: string): Promise<void> {
    await expect(this.outputContainer).toBeVisible();
    
    const displayedName = await this.outputName.textContent();
    const displayedEmail = await this.outputEmail.textContent();
    const displayedCurrentAddr = await this.outputCurrentAddress.textContent();
    const displayedPermanentAddr = await this.outputPermanentAddress.textContent();

    expect(displayedName).toContain(expectedName);
    expect(displayedEmail).toContain(expectedEmail);
    expect(displayedCurrentAddr).toContain(expectedCurrentAddr);
    expect(displayedPermanentAddr).toContain(expectedPermanentAddr);
  }
}
