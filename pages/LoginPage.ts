import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly usernameInput = "input[name='username']";
  readonly passwordInput = "input[name='password']";
  readonly loginButton = '#login-btn';
  readonly errorMessage = '#login-error';

  constructor(page: Page) {
    super(page);
  }

  async login(username: string, password: string) {
    // Espera explícita para depuración
    await this.page.waitForSelector(this.usernameInput, { timeout: 15000 });
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }

  async assertLoginError(message: string) {
    await this.assertText(this.errorMessage, message);
  }
}
