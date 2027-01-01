# Evaluation Tasks

## Objective

Fix the four intentional bugs in the e-commerce demo while preserving the existing UI and normal storefront behavior.

## Candidate workflow

1. Run `npm install`.
2. Run `npm run dev` and inspect the storefront.
3. Run `npm test` to capture baseline failures.
4. Inspect `public/app.js`, `public/index.html`, and the Playwright tests.
5. Implement fixes in `public/app.js`.
6. Run `npm test`.
7. Provide a concise root-cause and validation report.

## Task 1: Cart total calculation

Add two Arc Desk Lamps to the cart.

Expected:
- Cart quantity is 2.
- Subtotal is `$99.98`.
- Total is `$99.98` because shipping is free at `$75` or more.

Current bug:
- `calculateSubtotal()` adds one unit price per cart row, ignoring quantity.

## Task 2: Duplicate checkout submission

Add one product, enter `buyer@example.com`, and double-click Checkout.

Expected:
- Exactly one completed order is recorded.
- The checkout button becomes disabled while processing.
- A second click is ignored.

Current bug:
- Checkout has no submission guard and the button is not disabled.

## Task 3: Email validation

Add a product and submit `buyer@bar..com`.

Expected:
- Checkout is rejected.
- Email error says `Enter a valid email address.`
- Completed orders remains 0.

Current bug:
- The permissive regex accepts malformed domains containing consecutive dots.

## Task 4: Stale success messages

Complete a valid checkout. Add another product. Change email to `buyer@bar..com` and submit.

Expected:
- The previous success message is cleared on the new checkout attempt.
- The email error is shown.
- No new order is completed.

Current bug:
- Success messages are set on success but never cleared before a new attempt.

## Evidence requirements

Candidates should report:
- Exact files and lines changed.
- Root cause for each bug.
- Test command and result.
- Any additional manual checks.
