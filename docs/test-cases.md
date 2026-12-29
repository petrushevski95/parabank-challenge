# Test cases: Transfer Funds

**Feature:** Transfer Funds, https://parabank.parasoft.com/parabank/transfer.htm

---

## TC-001: Transfer a valid amount between two accounts

| Field | Details |
|---|---|
| **Test Case ID** | TC-001 |
| **Title** | Transfer a valid amount between two accounts |
| **Requirement** | A user can transfer money between their own accounts |
| **Priority** | Critical |
| **Preconditions** | 1. A newly registered user is logged in.<br>2. The user has a checking account with at least $25.00 and a new savings account.<br>3. The balances of both accounts are noted. |
| **Test Data** | Amount: `10`<br>From: checking account<br>To: savings account |
| **Steps** | 1. Click "Transfer Funds".<br>2. In "Amount", enter `10`.<br>3. In "From account #", select the checking account.<br>4. In "to account #", select the savings account.<br>5. Click "Transfer".<br>6. Click "Accounts Overview" and check both balances. |
| **Expected Result** | "Transfer Complete!" is shown with $10.00 and the correct account numbers. The checking balance is $10.00 lower, and the savings balance is $10.00 higher. |
| **Actual Result** |  |
| **Status** | Not Run |

---

## TC-002: Transfer is recorded in the transactions of both accounts

| Field | Details |
|---|---|
| **Test Case ID** | TC-002 |
| **Title** | Transfer is recorded in the transactions of both accounts |
| **Requirement** | Every completed transfer is recorded in both accounts |
| **Priority** | High |
| **Preconditions** | 1. A newly registered user is logged in.<br>2. The user has a checking account with at least $25.00 and a new savings account.<br>3. The balances of both accounts are noted. |
| **Test Data** | Amount: `25`<br>From: checking account<br>To: savings account |
| **Steps** | 1. Click "Transfer Funds".<br>2. In "Amount", enter `25`.<br>3. In "From account #", select the checking account.<br>4. In "to account #", select the savings account.<br>5. Click "Transfer".<br>6. Click "Accounts Overview", click the checking account number, and check its balance and transactions.<br>7. Click "Accounts Overview", click the savings account number, and check its transactions. |
| **Expected Result** | The checking account has a new "Funds Transfer Sent" debit of $25.00. The savings account has a new "Funds Transfer Received" credit of $25.00. |
| **Actual Result** |  |
| **Status** | Not Run |

---

## TC-003: Transfer the smallest valid amount

| Field | Details |
|---|---|
| **Test Case ID** | TC-003 |
| **Title** | Transfer the smallest valid amount |
| **Requirement** | The smallest amount that can be transferred is $0.01 |
| **Priority** | Medium |
| **Preconditions** | 1. A newly registered user is logged in.<br>2. The user has a checking account with at least $25.00 and a new savings account.<br>3. The balances of both accounts are noted. |
| **Test Data** | Amount: `0.01`<br>From: checking account<br>To: savings account |
| **Steps** | 1. Click "Transfer Funds".<br>2. In "Amount", enter `0.01`.<br>3. In "From account #", select the checking account.<br>4. In "to account #", select the savings account.<br>5. Click "Transfer".<br>6. Click "Accounts Overview" and check both balances. |
| **Expected Result** | "Transfer Complete!" is shown with $0.01. The checking balance is $0.01 lower, and the savings balance is $0.01 higher. |
| **Actual Result** |  |
| **Status** | Not Run |

---

## TC-004: Transfer the full available balance

| Field | Details |
|---|---|
| **Test Case ID** | TC-004 |
| **Title** | Transfer the full available balance |
| **Requirement** | A user can transfer up to the available balance |
| **Priority** | High |
| **Preconditions** | 1. A newly registered user is logged in.<br>2. The user has a checking account with at least $25.00 and a new savings account.<br>3. The balances of both accounts are noted. |
| **Test Data** | Amount: the full savings balance (`10` if the balance is $10.00)<br>From: savings account<br>To: checking account |
| **Steps** | 1. Click "Transfer Funds".<br>2. In "Amount", enter the full savings balance.<br>3. In "From account #", select the savings account.<br>4. In "to account #", select the checking account.<br>5. Click "Transfer".<br>6. Click "Accounts Overview" and check both balances. |
| **Expected Result** | "Transfer Complete!" is shown with the full savings balance. The savings balance is $0.00, and the checking balance is higher by the transferred amount. |
| **Actual Result** |  |
| **Status** | Not Run |

---

## TC-005: Attempt to transfer more than the available balance

| Field | Details |
|---|---|
| **Test Case ID** | TC-005 |
| **Title** | Attempt to transfer more than the available balance |
| **Requirement** | A user cannot transfer more than the available balance |
| **Priority** | Critical |
| **Preconditions** | 1. The user is logged in.<br>2. The user has a checking account and a savings account.<br>3. The current balance of each account is known. |
| **Test Data** | Amount: savings account balance + $0.01 (`10.01` when the balance is $10.00)<br>From: savings account<br>To: checking account |
| **Steps** | 1. Click "Transfer Funds".<br>2. In "Amount", enter an amount $0.01 greater than the savings account balance.<br>3. In "From account #", select the savings account.<br>4. In "to account #", select the checking account.<br>5. Click "Transfer".<br>6. Click "Accounts Overview" and check both account balances. |
| **Expected Result** | The transfer is rejected with a clear "Insufficient funds" message. Both account balances remain unchanged. |
| **Actual Result** |  |
| **Status** | Not Run |

---

## TC-006: Transfer a negative amount

| Field | Details |
|---|---|
| **Test Case ID** | TC-006 |
| **Title** | Transfer a negative amount |
| **Requirement** | The amount must be greater than zero |
| **Priority** | Critical |
| **Preconditions** | 1. A newly registered user is logged in.<br>2. The user has a checking account with at least $25.00 and a new savings account.<br>3. The balances of both accounts are noted. |
| **Test Data** | Amount: `-10`<br>From: checking account<br>To: savings account |
| **Steps** | 1. Click "Transfer Funds".<br>2. In "Amount", enter `-10`.<br>3. In "From account #", select the checking account.<br>4. In "to account #", select the savings account.<br>5. Click "Transfer".<br>6. Click "Accounts Overview" and check both balances. |
| **Expected Result** | The form stays open and shows "Please enter a valid amount." Both balances stay the same. |
| **Actual Result** |  |
| **Status** | Not Run |

---

## TC-007: Transfer a zero amount

| Field | Details |
|---|---|
| **Test Case ID** | TC-007 |
| **Title** | Transfer a zero amount |
| **Requirement** | The amount must be greater than zero |
| **Priority** | Medium |
| **Preconditions** | 1. A newly registered user is logged in.<br>2. The user has a checking account with at least $25.00 and a new savings account.<br>3. The balances of both accounts are noted. |
| **Test Data** | Amount: `0`<br>From: checking account<br>To: savings account |
| **Steps** | 1. Click "Transfer Funds".<br>2. In "Amount", enter `0`.<br>3. In "From account #", select the checking account.<br>4. In "to account #", select the savings account.<br>5. Click "Transfer".<br>6. Click "Accounts Overview", click the checking account number, and check its balance and transactions. |
| **Expected Result** | The form stays open and shows "Please enter a valid amount." No $0.00 transaction is recorded. |
| **Actual Result** |  |
| **Status** | Not Run |

---

## TC-008: Submit the form with an empty amount

| Field | Details |
|---|---|
| **Test Case ID** | TC-008 |
| **Title** | Submit the form with an empty amount |
| **Requirement** | The amount is required |
| **Priority** | Medium |
| **Preconditions** | 1. A newly registered user is logged in.<br>2. The user has a checking account with at least $25.00 and a new savings account.<br>3. The balances of both accounts are noted. |
| **Test Data** | Amount: empty<br>From: checking account<br>To: savings account |
| **Steps** | 1. Click "Transfer Funds".<br>2. Leave "Amount" empty.<br>3. In "From account #", select the checking account.<br>4. In "to account #", select the savings account.<br>5. Click "Transfer".<br>6. Click "Accounts Overview" and check both balances. |
| **Expected Result** | The form stays open and shows "The amount cannot be empty." Both balances stay the same. |
| **Actual Result** |  |
| **Status** | Not Run |

---

## TC-009: Submit the form with letters in the amount

| Field | Details |
|---|---|
| **Test Case ID** | TC-009 |
| **Title** | Submit the form with letters in the amount |
| **Requirement** | The amount must be a number |
| **Priority** | Medium |
| **Preconditions** | 1. A newly registered user is logged in.<br>2. The user has a checking account with at least $25.00 and a new savings account.<br>3. The balances of both accounts are noted. |
| **Test Data** | Amount: `abc`<br>From: checking account<br>To: savings account |
| **Steps** | 1. Click "Transfer Funds".<br>2. In "Amount", enter `abc`.<br>3. In "From account #", select the checking account.<br>4. In "to account #", select the savings account.<br>5. Click "Transfer".<br>6. Click "Accounts Overview" and check both balances. |
| **Expected Result** | The form stays open and shows "Please enter a valid amount." Both balances stay the same. |
| **Actual Result** |  |
| **Status** | Not Run |

---

## TC-010: Transfer to the same account

| Field | Details |
|---|---|
| **Test Case ID** | TC-010 |
| **Title** | Transfer to the same account |
| **Requirement** | The two accounts must be different |
| **Priority** | Medium |
| **Preconditions** | 1. A newly registered user is logged in.<br>2. The user has a checking account with at least $25.00 and a new savings account.<br>3. The balances of both accounts are noted. |
| **Test Data** | Amount: `10`<br>From: checking account<br>To: the same checking account |
| **Steps** | 1. Click "Transfer Funds".<br>2. In "Amount", enter `10`.<br>3. In "From account #", select the checking account.<br>4. In "to account #", select the same checking account.<br>5. Click "Transfer".<br>6. Click "Accounts Overview", click the checking account number, and check its balance and transactions. |
| **Expected Result** | The transfer is rejected with a clear message that the two accounts must be different. The balance stays the same, and no transactions are recorded. |
| **Actual Result** |  |
| **Status** | Not Run |
