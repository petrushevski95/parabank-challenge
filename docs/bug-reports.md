# Bug reports

## 1. Transfer Funds allows a transfer larger than the available balance, leaving the savings account negative

**Problem:**
Transfer Funds does not check whether the source account has enough money. A user can transfer more than the available balance from a savings account to a checking account. The savings account goes negative, and the checking account receives the full amount.

**Steps to reproduce:**

Precondition: a registered user with a checking account is logged in.

1. Click **"Open New Account"**.
2. Select **"SAVINGS"** as the account type, and keep the checking account selected as the account to transfer funds from.
3. Click **"Open New Account"**. The **"Account Opened!"** message shows the new account number.
4. Click **"Accounts Overview"** and note the balances of both accounts.
5. Click **"Transfer Funds"**.
6. In **"From account #"**, select the savings account.
7. In **"to account #"**, select the checking account.
8. In **"Amount"**, enter an amount higher than the savings account balance.
9. Click **"Transfer"**. The **"Transfer Complete!"** message is shown.
10. Click **"Accounts Overview"** and check both balances.
11. Click the savings account number, then click the **"Funds Transfer Sent"** transaction and check its details.

**Actual behaviour:**
The transfer is completed, although the savings account does not have enough money. For example, with an amount of $1,000.00:

- The savings account balance changes from $10.00 to -$990.00.
- The checking account balance changes from $90.00 to $1,090.00.
- The savings account shows a "Funds Transfer Sent" transaction of $1,000.00.

Video: https://jam.dev/c/f31a0160-e022-49ea-844d-2573b17805ea

**Expected behaviour:**
The transfer is rejected with a clear message, such as "Insufficient funds". Both balances stay the same, and no transaction is recorded.

**Severity:** Critical. Users can move money they do not have, which makes account balances incorrect.

**Priority:** Critical. Transferring funds is a core banking feature, and the bug can be reproduced through normal use.

**Environment:**
- URL: https://parabank.parasoft.com/parabank/transfer.htm
- Browser: Chrome 159.0.8154.113
- OS: Windows 11
- ParaBank settings (Admin Page): Data Access Mode SOAP, Init. Balance $100, Min. Balance $10
- Date found: 28 December 2026

---

## 2. Login accepts invalid credentials and opens another customer's account

**Problem:**
The login form does not reject invalid credentials. When a user enters a wrong password or a username that does not exist, ParaBank still logs them in, often as a different customer. They can see other customers' account data.

**Steps to reproduce:**

Precondition: a registered user, logged out of ParaBank.

1. Open https://parabank.parasoft.com/parabank/index.htm.
2. In **"Username"**, enter the registered user's username.
3. In **"Password"**, enter an incorrect password, such as `wrongpassword`.
4. Click **"Log In"**.
5. Check the name in the **"Welcome"** message and the accounts in **"Accounts Overview"**.
6. Click **"Log Out"**.
7. Repeat steps 2–6 with a different incorrect password.
8. Repeat steps 2–5 with a username that does not exist, such as `AAAAAAAAAAAAAAA`, and any password.

**Actual behaviour:**
All three logins succeed, and no error is shown. In the video, the first incorrect password opens the registered user's own account. The second one opens the account of another customer, John Smith, with a balance of $5,022.93. The username that does not exist opens the accounts of a third customer. The customer can be different each time.

Video: https://jam.dev/c/4bc9c1df-9a07-47e5-bb21-84a5f9b367f7

**Expected behaviour:**
All three logins are rejected with a clear message, such as "The username and password could not be verified". The user stays logged out, and no customer data is shown.

**Severity:** Critical. Anyone can access another customer's account without valid credentials.

**Priority:** Critical. Login protects all customer data, and the bug can be reproduced with any incorrect password.

**Environment:**
- URL: https://parabank.parasoft.com/parabank/index.htm
- Browser: Chrome 159.0.8154.113
- OS: Windows 11
- ParaBank settings (Admin Page): Data Access Mode SOAP, Init. Balance $100, Min. Balance $10
- Date found: 28 December 2026

---

## 3. Bill Pay shows a successful payment, but the money is not taken from the account

**Problem:**
Bill Pay confirms that a payment was successful, but the payment is not processed. The account balance does not change, and the payment does not appear in the account's transactions.

**Steps to reproduce:**

Precondition: a registered user is logged in and has a checking account with a balance of at least $50.00.

1. Click **"Accounts Overview"** and note the balance of the checking account.
2. Click **"Bill Pay"**.
3. Fill in **"Payee Name"**, **"Address"**, **"City"**, **"State"**, **"Zip Code"** and **"Phone #"** with any valid details.
4. In **"Account #"** and **"Verify Account #"**, enter the same payee account number, such as `24888`.
5. In **"Amount"**, enter `49`.
6. In **"From account #"**, select the checking account.
7. Click **"Send Payment"**. The **"Bill Payment Complete"** message is shown.
8. Click **"Accounts Overview"** and check the balance of the checking account.
9. Click the checking account number and check its transactions.

**Actual behaviour:**
The "Bill Payment Complete" message says that the payment of $49.00 was successful. The checking account balance stays at $100.00, and the account shows "No transactions found."

Video: https://jam.dev/c/4a9b9495-03ed-4981-8e5f-80d2d09ca865

**Expected behaviour:**
The account balance decreases by $49.00, and the payment appears in the list of transactions. If the payment cannot be processed, an error message is shown instead of a confirmation.

**Severity:** Critical. Bills are not paid even though the user is told they are, and there is no record of the payment.

**Priority:** Critical. Bill Pay is a core banking feature, and the bug can be reproduced through normal use.

**Environment:**
- URL: https://parabank.parasoft.com/parabank/billpay.htm
- Browser: Chrome 159.0.8154.113
- OS: Windows 11
- ParaBank settings (Admin Page): Data Access Mode SOAP, Init. Balance $100, Min. Balance $10
- Date found: 28 December 2026

---

## 4. Request Loan accepts a down payment higher than the available balance, leaving the account negative

**Problem:**
Request Loan does not check whether the account has enough money for the down payment. The loan can be approved even when the down payment is higher than the balance, and the account goes negative.

**Steps to reproduce:**

Precondition: a registered user is logged in and has a checking account with a balance of $100.00.

1. Click **"Accounts Overview"** and note the balance of the checking account.
2. Click **"Request Loan"**.
3. In **"Loan Amount"**, enter `500`.
4. In **"Down Payment"**, enter an amount higher than the balance, such as `200`.
5. In **"From account #"**, select the checking account.
6. Click **"Apply Now"** and check the **"Status"**. If it is **"Denied"**, repeat steps 2–6 with a different loan amount.
7. Click **"Accounts Overview"** and check the balances.

**Actual behaviour:**
The loan is approved. The checking account balance changes from $100.00 to -$100.00, and a new loan account with $500.00 is created. In the video, a first request for $400.00 with the same down payment is denied, and the request for $500.00 is approved.

Video: https://jam.dev/c/df38256b-9db0-4a87-a243-9ff446ecd04e

**Expected behaviour:**
The loan request is rejected with a clear message that the balance is too low for the down payment. The balance stays the same, and no loan account is created.

**Severity:** High. Users can get a loan without having the money for the down payment, and the account balance goes negative.

**Priority:** High. Request Loan is a core banking feature, and the bug can be reproduced through normal use.

**Environment:**
- URL: https://parabank.parasoft.com/parabank/requestloan.htm
- Browser: Chrome 159.0.8154.113
- OS: Windows 11
- ParaBank settings (Admin Page): Data Access Mode SOAP, Init. Balance $100, Min. Balance $10, Loan Provider JMS, Loan Processor Available Funds, Threshold 20%
- Date found: 28 December 2026

---

## 5. Find Transactions accepts invalid dates and shows "NaN-NaN-NaN" and "undefined" in the results

**Problem:**
The date searches in Find Transactions accept dates that do not exist, such as 99-99-2026. Instead of an error message, the user sees a Transaction Results table with one row that contains "NaN-NaN-NaN" as the date and "undefined" as the transaction. The same row also appears when a valid date has no transactions.

**Steps to reproduce:**

Precondition: a registered user is logged in and has an account with at least one transaction.

1. Click **"Find Transactions"**.
2. In **"Select an account"**, select the account that has the transaction.
3. In **"Find by Date"**, enter `99-99-2026`.
4. Click the **"Find Transactions"** button under that field and check the results.
5. Click **"undefined"** in the results.
6. Click **"Find Transactions"** in the left menu and select the same account.
7. In **"Find by Date Range"**, enter `99-99-2026` in both date fields.
8. Click the **"Find Transactions"** button under those fields and check the results.
9. To compare, repeat both searches with valid dates that include the transaction, such as `12-28-2026` for the date and `12-27-2026` to `12-28-2026` for the range.

**Actual behaviour:**
With the invalid dates, both searches open Transaction Results with one row: "NaN-NaN-NaN" in the Date column and "undefined" in the Transaction column. No message says that the date is invalid. Clicking "undefined" opens an error page: "Could not find transaction # undefined". With the valid dates, both searches show the transaction correctly.

Video: https://jam.dev/c/b7eef83b-e74c-4cef-ad2d-36b1ea78da18

**Expected behaviour:**
The search is not started, and a clear message is shown next to the incorrect field, such as "Invalid date". The form already shows "Invalid date format" when one of the dates in the date range is empty. If a valid date has no transactions, a message such as "No transactions found" is shown.

**Severity:** Low. No money or data is affected, but the results are confusing and look like a real transaction row.

**Priority:** Medium. Users can also see this row in normal use, when they search for a valid date that has no transactions.

**Environment:**
- URL: https://parabank.parasoft.com/parabank/findtrans.htm
- Browser: Chrome 159.0.8154.113
- OS: Windows 11
- ParaBank settings (Admin Page): Data Access Mode SOAP, Init. Balance $100, Min. Balance $10
- Date found: 28 December 2026
