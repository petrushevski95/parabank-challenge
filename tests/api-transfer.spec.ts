import { APIRequestContext, expect, test } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { createUser } from '../test-data/users';

const headers = { Accept: 'application/json' };

async function getBalance(request: APIRequestContext, accountId: number) {
  const response = await request.get(`services/bank/accounts/${accountId}`, {
    headers,
  });
  const account = await response.json();
  return account.balance;
}

test('a transfer request moves money from checking to savings', async ({
  page,
  request,
}) => {
  const registerPage = new RegisterPage(page);
  const user = createUser();
  const amount = 10;

  // Registration goes through the browser, everything after it through the API.
  await registerPage.open();
  await registerPage.register(user);
  await expect(registerPage.title).toHaveText(`Welcome ${user.username}`);

  const loginResponse = await request.get(
    `services/bank/login/${user.username}/${user.password}`,
    { headers },
  );
  const customer = await loginResponse.json();
  expect(customer.lastName).toBe(user.lastName);

  const accountsResponse = await request.get(
    `services/bank/customers/${customer.id}/accounts`,
    { headers },
  );
  const accounts = await accountsResponse.json();
  const checkingId = accounts[0].id;

  // Account type 1 is SAVINGS.
  const savingsResponse = await request.post('services/bank/createAccount', {
    headers,
    params: {
      customerId: customer.id,
      newAccountType: 1,
      fromAccountId: checkingId,
    },
  });
  const savingsAccount = await savingsResponse.json();
  const savingsId = savingsAccount.id;

  const checkingBalance = await getBalance(request, checkingId);
  const savingsBalance = await getBalance(request, savingsId);
  expect(checkingBalance).toBeGreaterThanOrEqual(amount);

  const transferResponse = await request.post('services/bank/transfer', {
    params: { fromAccountId: checkingId, toAccountId: savingsId, amount },
  });
  expect(transferResponse.status()).toBe(200);
  expect(await transferResponse.text()).toBe(
    `Successfully transferred $10 from account #${checkingId} to account #${savingsId}`,
  );

  const newCheckingBalance = await getBalance(request, checkingId);
  const newSavingsBalance = await getBalance(request, savingsId);
  expect(newCheckingBalance).toBeCloseTo(checkingBalance - amount, 2);
  expect(newSavingsBalance).toBeCloseTo(savingsBalance + amount, 2);
});
