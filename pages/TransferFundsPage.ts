import { Locator, Page } from '@playwright/test';

export class TransferFundsPage {
  readonly confirmationTitle: Locator;
  readonly transferredAmount: Locator;
  readonly fromAccount: Locator;
  readonly toAccount: Locator;

  constructor(private readonly page: Page) {
    this.confirmationTitle = page.getByRole('heading', {
      name: 'Transfer Complete!',
    });
    this.transferredAmount = page.locator('#amountResult');
    this.fromAccount = page.locator('#fromAccountIdResult');
    this.toAccount = page.locator('#toAccountIdResult');
  }

  async open() {
    await this.page.getByRole('link', { name: 'Transfer Funds' }).click();
  }

  async transfer(amount: number, fromAccount: string, toAccount: string) {
    await this.page.locator('#amount').fill(amount.toString());
    await this.page.locator('#fromAccountId').selectOption(fromAccount);
    await this.page.locator('#toAccountId').selectOption(toAccount);
    await this.page.getByRole('button', { name: 'Transfer' }).click();
  }
}
