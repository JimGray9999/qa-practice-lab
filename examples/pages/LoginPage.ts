import { expect, type Locator, type Page } from '@playwright/test';

// The demo shows its accepted usernames and shared password on the login page.
// Override them with environment variables if the site changes them.
export const PASSWORD = process.env.SAUCE_PASSWORD ?? 'secret_sauce';
export const USERS = {
  standard: process.env.SAUCE_STANDARD_USER ?? 'standard_user',
  lockedOut: process.env.SAUCE_LOCKED_USER ?? 'locked_out_user',
};

export class LoginPage {
  readonly username: Locator;
  readonly password: Locator;
  readonly submit: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.username = page.getByTestId('username');
    this.password = page.getByTestId('password');
    this.submit = page.getByTestId('login-button');
    this.error = page.getByTestId('error');
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.submit.click();
  }

  async loginAsStandardUser() {
    await this.goto();
    await this.login(USERS.standard, PASSWORD);
    await expect(this.page).toHaveURL(/inventory/);
  }
}
