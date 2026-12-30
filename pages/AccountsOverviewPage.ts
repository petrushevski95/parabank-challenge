import { Locator, Page } from '@playwright/test';

export class AccountsOverviewPage {
  readonly title: Locator;
  readonly welcomeMessage: Locator;
  readonly accountNumbers: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByRole('heading', { name: 'Accounts Overview' });
    this.welcomeMessage = page.locator('#leftPanel .smallText');
    this.accountNumbers = page.locator('#accountTable tbody a');
  }

  async open() {
    await this.page.getByRole('link', { name: 'Accounts Overview' }).click();
  }

  async logOut() {
    await this.page.getByRole('link', { name: 'Log Out' }).click();
  }

  async openAccount(accountNumber: string) {
    await this.page.getByRole('link', { name: accountNumber }).click();
  }

  async getBalance(accountNumber: string) {
    const row = this.page.getByRole('row', { name: accountNumber });
    const balance = await row.locator('td').nth(1).innerText();
    return Number(balance.replace('$', '').replaceAll(',', ''));
  }
}
