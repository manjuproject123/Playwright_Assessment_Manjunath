import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { BASE_URLS, SUCCESS_MESSAGE } from '../utils/constants';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly flashMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('button[type="submit"]');
    this.flashMessage = page.locator('#flash');
  }

  /**
   * Navigate to the login page.
   */
  async navigate(): Promise<void> {
    await this.page.goto(BASE_URLS.LOGIN);
    await expect(this.page).toHaveURL(/.*\/login/);
  }

  /**
   * Enter credentials and click login.
   */
  async login(user: string, pass: string): Promise<void> {
    await expect(this.usernameInput).toBeVisible();
    await this.usernameInput.fill(user);
    await this.passwordInput.fill(pass);
    await this.loginButton.click();
  }

  /**
   * Verify success message matches expected string.
   */
  async verifySuccessMessage(expectedText: string = SUCCESS_MESSAGE): Promise<void> {
    await expect(this.flashMessage).toBeVisible();
    const flashText = await this.flashMessage.textContent();
    expect(flashText).toContain(expectedText);
  }
}
