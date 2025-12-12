import { Page, expect } from '@playwright/test';

export class LoginPage {

  url = "https://www.saucedemo.com/";
  usernameInput;
  passwordInput;
  loginButton;

  constructor(private page: Page) {

    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton   = page.locator('[data-test="login-button"]');
  }

 
  async login(username: string, password: string) {
    await this.page.goto(this.url);
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  
  async verifyLogin() {
    await expect(this.page.locator('.app_logo')).toBeVisible();
    await expect(this.page.url()).toContain('inventory');
  }
}
