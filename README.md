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
