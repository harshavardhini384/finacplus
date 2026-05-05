# Playwright TypeScript Framework (POM)

This project follows Page Object Model with separate page files and spec files.

## Setup

1. Install dependencies:
   - `npm.cmd install` (PowerShell on restricted policy)
   - or `npm install` (if policy permits)
2. Install Playwright browsers:
   - `npx.cmd playwright install` (PowerShell on restricted policy)
   - or `npx playwright install`
3. Create `.env` file from `.env.example` and set your values.

## Project structure

- `pages/` - page object classes
- `tests/ui/` - UI test specs
- `tests/api/` - API test specs
- `utils/` - reusable utilities
- `output/book-details.txt` - generated file from UI test

## Run tests

- All tests: `npm test`
- UI only: `npm run test:ui`
- API only: `npm run test:api`
- Headed mode: `npm run test:headed`

## Notes

- New user creation in DemoQA is intentionally manual as per assignment.
- UI test uses `DEMOQA_USERNAME` and `DEMOQA_PASSWORD`.
- API test uses ReqRes with `REQRES_API_KEY` and defaults to:
  - `REQRES_BASE_URL=https://reqres.in`
  - `REQRES_USERS_PATH=/api/users`
- If API test returns 401, use a valid key from your ReqRes dashboard and re-run.
