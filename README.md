# Insurance Application Automation Testing

## Project Overview

This project automates the testing of the InsureHub Insurance Web Application using **Playwright with JavaScript**.

The project covers the Health Insurance journey, including quote generation, plan comparison, proposal form validation, and payment functionality.

## Technologies Used

- JavaScript
- Playwright
- Node.js
- Visual Studio Code
- Git and GitHub
- HTML Test Reports

## Project Structure

```text
Insurance-Automation/
│
├── pages/
│   └── QuotePage.js
│
├── tests/
│   ├── quote.spec.js
│   ├── negative-quote.spec.js
│   ├── boundary-quote.spec.js
│   ├── plans.spec.js
│   ├── purchase.spec.js
│   ├── payment.spec.js
│   └── inspect-form.spec.js
│
├── test-data/
│   └── testData.js
│
├── playwright-report/
├── test-results/
├── package.json
├── playwright.config.js
└── README.md
```

## Test Coverage

### 1. Health Insurance Quote
- Verify successful quote generation.
- Verify insurance form functionality.
- Verify required field validation.

### 2. Negative Testing
- Submit an empty quote form.
- Verify missing age and city validations.
- Verify invalid age restrictions.

### 3. Boundary Value Testing
- Verify minimum eligible age (18).
- Verify maximum eligible age (80).

### 4. Insurance Plan Testing
- Verify all four insurance plans are displayed.
- Verify premium prices.
- Verify Buy This Plan navigation.

### 5. Proposal Form Testing
- Verify mandatory field validations.
- Verify customer details.
- Verify nominee information.
- Verify declaration validation.
- Verify successful navigation to payment.

### 6. Payment Testing
- Verify payment frequency options.
- Verify payment methods.
- Verify card number and CVV validation.
- Verify UPI validation.
- Verify invalid discount code.
- Verify SAVE10 and FIRSTYEAR discount calculations.

## Cross-Browser Testing

The test suite is configured to run on:

- Chromium
- Firefox
- WebKit

## Test Execution

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Run all tests:

```bash
npx playwright test
```

Run tests in Chromium:

```bash
npx playwright test --project=chromium
```

Run tests in Firefox:

```bash
npx playwright test --project=firefox
```

Run tests in WebKit:

```bash
npx playwright test --project=webkit
```

Open the HTML report:

```bash
npx playwright show-report
```

## Test Execution Results

**Total Tests Passed: 87**

| Browser | Result |
|---|---:|
| Chromium | 29 Passed |
| Firefox | 29 Passed |
| WebKit | 29 Passed |
| **Total** | **87 Passed** |

## Key Learning Outcomes

- Practical experience with Playwright automation.
- Page Object Model (POM) implementation.
- Positive and negative test scenarios.
- Boundary value analysis.
- Form and payment validation.
- Cross-browser testing.
- HTML test reporting.

## Project Status

Completed initial automation suite with 87 passing tests across three browsers.

**Automation Framework:** Playwright with JavaScript
## Project Information

**Project Name:** Insurance Application Automation Testing

**Role:** QA Automation Engineer (Project)

**Automation Tool:** Playwright

**Programming Language:** JavaScript

**Design Pattern:** Page Object Model (POM)

**Browsers Tested:** Chromium, Firefox, WebKit

**Total Test Cases:** 87 Passed

**Testing Types:**
- Functional Testing
- Negative Testing
- Boundary Value Testing
- Form Validation Testing
- Payment Testing
- Cross-Browser Testing

**GitHub Repository:** https://github.com/Sreecharan378/Insurance-Automation