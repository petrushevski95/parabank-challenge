import { Locator, Page } from '@playwright/test';

export class AccountDetailsPage {
  readonly accountType: Locator;
  readonly balance: Locator;
  readonly transactions: Locator;

  constructor(page: Page) {
    this.accountType = page.locator('#accountType');
    this.balance = page.locator('#balance');
    this.transactions = page.locator('#transactionTable tbody tr');
  }
}
