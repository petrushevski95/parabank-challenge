import { expect, test } from '@playwright/test';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { LoginPage } from '../pages/LoginPage';
import { RegisterPage } from '../pages/RegisterPage';
import { createUser } from '../test-data/users';

test('a new user can register, log out and log in again', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const accountsOverviewPage = new AccountsOverviewPage(page);
  const loginPage = new LoginPage(page);
  const user = createUser();
  const welcomeText = `Welcome ${user.firstName} ${user.lastName}`;

  await registerPage.open();
  await registerPage.register(user);
  await expect(registerPage.title).toHaveText(`Welcome ${user.username}`);
  await expect(registerPage.confirmationMessage).toHaveText(
    'Your account was created successfully. You are now logged in.',
  );
  await expect(accountsOverviewPage.welcomeMessage).toHaveText(welcomeText);

  await accountsOverviewPage.open();
  await expect(accountsOverviewPage.accountNumbers).toHaveCount(1);
  const accountNumber = await accountsOverviewPage.accountNumbers.innerText();

  await accountsOverviewPage.logOut();
  await expect(loginPage.loginButton).toBeVisible();

  await loginPage.logIn(user.username, user.password);
  await expect(accountsOverviewPage.welcomeMessage).toHaveText(welcomeText);
  await expect(accountsOverviewPage.title).toBeVisible();
  await expect(accountsOverviewPage.accountNumbers).toHaveText([accountNumber]);
});
