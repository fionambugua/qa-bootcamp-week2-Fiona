# Week 2 QA Capstone – Toolshop Automation

## Project Overview

This project demonstrates UI and API test automation using Playwright and TypeScript against the Practice Software Testing Toolshop application.

The capstone focuses on meaningful test selection, Page Object Model, API testing, test-data cleanup, debugging using traces and reliable condition-based waiting.

## Selected Test Cases

### C1 – Search by Name (UI)

Searches for "pliers" and verifies that all returned product names contain the search keyword.

Implementation:
- `pages/SearchPage.ts`
- `tests/search.spec.ts`

### C4 – Add to a Cart (API)

Creates a cart, retrieves a valid product ID, adds the product to the cart, verifies the cart contents and deletes the cart after execution.

Implementation:
- `tests/cart.spec.ts`

## Flakiness Drill

The flakiness drill uses a trainer-provided HTML page that responds after a random delay.

The original test uses a fixed wait and reads the message once. The corrected test uses a Playwright web-first assertion to wait for the expected message.

Implementation:
- `tests/drill/index.html`
- `tests/drill/flaky-save.spec.ts`

## Technologies

- Playwright
- TypeScript
- Node.js
- VS Code
- Git and GitHub

## Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
cd qa-bootcamp-week2-starter
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running the Tests

Run the UI test:

```bash
npx playwright test tests/search.spec.ts
```

Run the API test:

```bash
npx playwright test tests/cart.spec.ts
```

Run both capstone tests:

```bash
npx playwright test tests/search.spec.ts tests/cart.spec.ts
```

Run the flakiness drill 20 times:

```bash
npx playwright test tests/drill/flaky-save.spec.ts --repeat-each=20 --workers=1
```

## Failure Diagnosis

An intentional assertion failure was introduced and investigated using Playwright Trace Viewer.



