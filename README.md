# Playwright Assessment Manjunath

This project is a Playwright + TypeScript automation framework for testing a mix of UI flows and database-backed scenarios.

## Project Overview

The suite covers:
- Login automation against the-internet.herokuapp.com
- Form submission validation on DemoQA
- Product search and cart flow on Automation Exercise
- File upload validation
- Web table CRUD interactions
- PostgreSQL-backed test data and execution history logging

## Folder Structure

```text
Playwright_Assessment_Manjunath/
├── database/
├── fixtures/
├── logs/
├── pages/
├── screenshots/
├── test-data/
├── tests/
├── utils/
├── .env
├── .gitignore
├── global-setup.ts
├── package.json
├── playwright.config.ts
├── README.md
└── tsconfig.json
```

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```
2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## PostgreSQL Setup

1. Ensure PostgreSQL is running locally.
2. Create a database named `playwright_assessment`.
3. Load the SQL seed files:
   ```bash
   psql -U postgres -d playwright_assessment -f database/database.sql
   psql -U postgres -d playwright_assessment -f database/sample_data.sql
   ```
4. Update the database credentials in `.env`.

## Environment Variables

The `.env` file should include:

```env
BASE_URL=https://the-internet.herokuapp.com
DB_HOST=localhost
DB_PORT=5432
DB_NAME=playwright_assessment
DB_USER=postgres
DB_PASSWORD=postgres
USERNAME=tomsmith
PASSWORD=SuperSecretPassword!
```

## Running Tests

Run the full suite:
```bash
npm test
```

Run individual suites:
```bash
npm run login
npm run form
npm run product
npm run upload
npm run webtable
```

Run headed mode:
```bash
npm run headed
```

## HTML Report

Open the HTML report after a run:
```bash
npm run report
```

## Screenshots

Screenshots are stored in the `screenshots/` folder after each test run.

## Troubleshooting

- If PostgreSQL queries fail, confirm your `.env` values and whether the database is running.
- If browsers are missing, run `npx playwright install`.
- If tests fail due to timing, rerun them locally and inspect the generated report under `playwright-report/`.
