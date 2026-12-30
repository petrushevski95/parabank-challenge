# ParaBank Testing

Manual and automated testing of [ParaBank](https://parabank.parasoft.com/parabank/index.htm),
a demo banking website. The automated tests use Playwright and TypeScript.

## Documents

- [Test cases](docs/test-cases.md): 10 test cases for Transfer Funds
- [Bug reports](docs/bug-reports.md): 5 bugs, each with steps and a video

## Automated tests

| Test                     | Type | What it checks                                                        |
| ------------------------ | ---- | --------------------------------------------------------------------- |
| `register.spec.ts`       | UI   | A new user registers, logs out and logs in again                      |
| `open-account.spec.ts`   | UI   | A user opens a savings account and the deposit is taken from checking |
| `transfer-funds.spec.ts` | UI   | A user transfers $10 and both balances are updated                    |
| `api-transfer.spec.ts`   | API  | A transfer request moves $10 between two accounts                     |

## How to run

You need Node.js 20 or newer.

1. Clone the repository and open its folder.
2. Install the packages and the browser:

   ```
   npm install
   npx playwright install chromium
   ```

3. Open the [Admin Page](https://parabank.parasoft.com/parabank/admin.htm),
   set **Data Access Mode** to **JDBC** and click **Submit**.
4. Run the tests:

   ```
   npm test
   ```

Other commands:

- `npm run test:headed` runs the tests in a visible browser
- `npm run report` opens the HTML report

## Project structure

```
docs/        test cases and bug reports
pages/       page objects, one class per page
test-data/   creates a unique user for each test
tests/       UI and API tests
```

## Test approach

- **Page Object Model:** locators and page actions are in `pages/`, and checks are in the tests.
- **Test data:** every test registers its own user, so the tests do not depend on each other.
- **Balances:** starting balances can change, so the tests read them first and then check the difference.
- **API test:** the user is registered in the browser because the API has no registration request.
  Everything after that uses the API.

## Known issues

- ParaBank is a public site and all visitors share its settings. If a UI test fails,
  check that Data Access Mode is still JDBC and run the test again.
- The test cases have not been run yet, so their status is "Not Run".
- The bugs were found with Data Access Mode set to SOAP. Some may behave differently in JDBC.
