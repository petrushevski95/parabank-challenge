import { expect, test } from '@playwright/test';
import { AccountDetailsPage } from '../pages/AccountDetailsPage';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { OpenAccountPage } from '../pages/OpenAccountPage';
import { RegisterPage } from '../pages/RegisterPage';
import { TransferFundsPage } from '../pages/TransferFundsPage';
import { createUser } from '../test-data/users';

test('a user can transfer money from checking to savings', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const accountsOverviewPage = new AccountsOverviewPage(page);
  const openAccountPage = new OpenAccountPage(page);
  const transferFundsPage = new TransferFundsPage(page);
  const accountDetailsPage = new AccountDetailsPage(page);
  const user = createUser();
  const amount = 10;

  await registerPage.open();
  await registerPage.register(user);

  await accountsOverviewPage.open();
  const checkingAccount = await accountsOverviewPage.accountNumbers.innerText();

  await openAccountPage.open();
  await openAccountPage.openAccount('SAVINGS', checkingAccount);
  await expect(openAccountPage.confirmationTitle).toBeVisible();
  const savingsAccount = await openAccountPage.newAccountNumber.innerText();

  await accountsOverviewPage.open();
  const checkingBalance =
    await accountsOverviewPage.getBalance(checkingAccount);
  const savingsBalance = await accountsOverviewPage.getBalance(savingsAccount);
  expect(checkingBalance).toBeGreaterThanOrEqual(amount);

  await transferFundsPage.open();
  await transferFundsPage.transfer(amount, checkingAccount, savingsAccount);
  await expect(transferFundsPage.confirmationTitle).toBeVisible();
  await expect(transferFundsPage.transferredAmount).toHaveText('$10.00');
  await expect(transferFundsPage.fromAccount).toHaveText(checkingAccount);
  await expect(transferFundsPage.toAccount).toHaveText(savingsAccount);

  await accountsOverviewPage.open();
  const newCheckingBalance =
    await accountsOverviewPage.getBalance(checkingAccount);
  const newSavingsBalance =
    await accountsOverviewPage.getBalance(savingsAccount);
  expect(newCheckingBalance).toBeCloseTo(checkingBalance - amount, 2);
  expect(newSavingsBalance).toBeCloseTo(savingsBalance + amount, 2);

  // The first transaction is the opening deposit, the second one is this transfer.
  await accountsOverviewPage.openAccount(checkingAccount);
  await expect(accountDetailsPage.transactions).toHaveCount(2);
  await expect(accountDetailsPage.transactions.last()).toContainText(
    'Funds Transfer Sent',
  );
  await expect(accountDetailsPage.transactions.last()).toContainText('$10.00');
});
