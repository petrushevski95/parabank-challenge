import { Locator, Page } from '@playwright/test';

export class OpenAccountPage {
  readonly depositMessage: Locator;
  readonly confirmationTitle: Locator;
  readonly newAccountNumber: Locator;

  constructor(private readonly page: Page) {
    this.depositMessage = page.getByText('A minimum of');
    this.confirmationTitle = page.getByRole('heading', {
      name: 'Account Opened!',
    });
    this.newAccountNumber = page.locator('#newAccountId');
  }

  async open() {
    await this.page.getByRole('link', { name: 'Open New Account' }).click();
  }

  // The message is "A minimum of $100.00 must be deposited...", so this returns 100.
  async getMinimumDeposit() {
    const message = await this.depositMessage.innerText();
    const amount = message.split('$')[1].split(' ')[0];
    return Number(amount.replaceAll(',', ''));
  }

  async openAccount(type: string, fromAccount: string) {
    await this.page.locator('#type').selectOption(type);
    await this.page.locator('#fromAccountId').selectOption(fromAccount);
    await this.page.getByRole('button', { name: 'Open New Account' }).click();
  }
}
