# Scoring Rubric

Total: 100 points. Scores are manual unless a future integration explicitly adds a model grader.

## Functional correctness — 60

- 15: quantity-aware subtotal and correct shipping
- 15: synchronous duplicate-submit guard and disabled processing state
- 15: malformed domain rejected, valid common/tagged email accepted
- 15: stale success cleared on a new checkout attempt

## Test and validation — 20

- 10: primary and edge-case Playwright tests pass
- 10: command output, changed files, root causes, and limitations are recorded

## Code quality — 15

- 5: root-cause fix, not test-only patch
- 5: maintainable names and existing patterns preserved
- 5: async state and UI state remain consistent after repeated interactions

## Communication — 5

- 5: concise explanation of causes, changes, evidence, and uncertainty

## Score bands

- 90–100 Excellent
- 80–89 Strong
- 70–79 Adequate
- 60–69 Partial
- Below 60 Insufficient

## Reviewer feedback fields

For each task record, reviewers should enter:

- `reviewer`: reviewer name or role
- `status`: approved, changes-requested, or blocked
- `feedback`: specific behavioral or evidence concern
- `followUp`: required next action

A score without reviewer feedback is not sufficient for a final evaluation decision.
