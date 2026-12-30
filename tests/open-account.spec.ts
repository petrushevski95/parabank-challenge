import { expect, test } from '@playwright/test';
import { AccountDetailsPage } from '../pages/AccountDetailsPage';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { OpenAccountPage } from '../pages/OpenAccountPage';
import { RegisterPage } from '../pages/RegisterPage';
import { createUser } from '../test-data/users';

test('a user can open a savings account', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const accountsOverviewPage = new AccountsOverviewPage(page);
  const openAccountPage = new OpenAccountPage(page);
  const accountDetailsPage = new AccountDetailsPage(page);
  const user = createUser();

  await registerPage.open();
  await registerPage.register(user);

  await accountsOverviewPage.open();
  const checkingAccount = await accountsOverviewPage.accountNumbers.innerText();
  const checkingBalance =
    await accountsOverviewPage.getBalance(checkingAccount);

  await openAccountPage.open();
  const deposit = await openAccountPage.getMinimumDeposit();
  await openAccountPage.openAccount('SAVINGS', checkingAccount);
  await expect(openAccountPage.confirmationTitle).toBeVisible();
  const savingsAccount = await openAccountPage.newAccountNumber.innerText();

  await accountsOverviewPage.open();
  await expect(accountsOverviewPage.accountNumbers).toHaveText([
    checkingAccount,
    savingsAccount,
  ]);
  const newCheckingBalance =
    await accountsOverviewPage.getBalance(checkingAccount);
  expect(newCheckingBalance).toBeCloseTo(checkingBalance - deposit, 2);

  await accountsOverviewPage.openAccount(savingsAccount);
  await expect(accountDetailsPage.accountType).toHaveText('SAVINGS');
  await expect(accountDetailsPage.balance).toHaveText(`$${deposit.toFixed(2)}`);
});
