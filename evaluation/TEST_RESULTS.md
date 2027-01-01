# Actual Test Results

## 2027-01-01

Command: `npm test`

Result: 12 passed, 0 failed, 12 total.

Tests covered:

- cart total uses quantity
- checkout prevents duplicate submissions
- email validation rejects malformed domain
- a new checkout attempt clears stale success
- removing the final quantity resets subtotal and total
- shipping is free at the exact free-shipping threshold
- valid tagged email with a multi-label domain completes checkout
- domain label beginning with a hyphen is rejected
- dashboard lists all products and fits a mobile viewport
- checkout rejects an empty cart with a useful error
- shipping is charged below the free-shipping threshold
- email local-part with consecutive dots is rejected

Command: `npm run test:report`

Result: 12 passed, 0 failed, 12 total.

Generated report: `playwright-report/index.html`.

The command completed and printed `HTML report generated at playwright-report/index.html`.

## Evidence rule

Do not replace this file with expected results. Update it only after a command completes and output is observed.
