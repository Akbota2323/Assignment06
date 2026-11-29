# Budget Check: Code vs Low-code (Software Engineering, Assignment #06)

Student: Abylkakova Akbota, ID 24B031599
Application: Expense Tracker (mini version), feature "Budget check". Fictional data only.

## What the feature does
For every new expense (amount, category, monthly limit, optional note) it adds the amount to the running total of the category and returns:

| Total vs limit | Status |
| --- | --- |
| below 80% | OK |
| 80% up to and including 100% | WARNING |
| above 100% | OVER_BUDGET |

Invalid input (amount empty, 0, negative or not a number; unknown category; limit out of range; note longer than 50 characters) is rejected and no total changes.

## Two implementations
- `code/` - HTML + JavaScript, no dependencies
  - `budget.js` - validation, core logic, output formatting
  - `index.html` - user interface (output through `textContent`)
  - `test.js` - 13 automated test cases
- `lowcode/` - the same feature in AppSheet (free plan); see `lowcode/appsheet-config.md`

## How to run
1. Open `code/index.html` in a browser to use the form.
2. In a terminal inside `code/` run `node test.js`. All 13 tests should pass.

## History
- Commit "baseline v1": first version, 10/10 tests, before the code review.
- Commit "fix": four defects found in the review fixed, regression tests T11-T13 added (10/13 on v1, 13/13 on v2).

## Report
`report/` holds the PDF report with test tables, review log, security assessment and comparison.

No API keys, passwords or real personal data are stored in this repository.
