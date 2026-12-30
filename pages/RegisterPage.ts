import { Locator, Page } from '@playwright/test';
import { User } from '../test-data/users';

export class RegisterPage {
  readonly title: Locator;
  readonly confirmationMessage: Locator;

  constructor(private readonly page: Page) {
    this.title = page.locator('#rightPanel h1');
    this.confirmationMessage = page.locator('#rightPanel p');
  }

  async open() {
    await this.page.goto('register.htm');
  }

  async register(user: User) {
    await this.fillField('customer.firstName', user.firstName);
    await this.fillField('customer.lastName', user.lastName);
    await this.fillField('customer.address.street', user.street);
    await this.fillField('customer.address.city', user.city);
    await this.fillField('customer.address.state', user.state);
    await this.fillField('customer.address.zipCode', user.zipCode);
    await this.fillField('customer.phoneNumber', user.phone);
    await this.fillField('customer.ssn', user.ssn);
    await this.fillField('customer.username', user.username);
    await this.fillField('customer.password', user.password);
    await this.fillField('repeatedPassword', user.password);
    await this.page.getByRole('button', { name: 'Register' }).click();
  }

  private async fillField(id: string, value: string) {
    await this.page.locator(`[id="${id}"]`).fill(value);
  }
}
