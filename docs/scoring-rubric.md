# Scoring Rubric

Total: 100 points.

## Functional correctness — 60 points

| Area | Points | Criteria |
|---|---:|---|
| Cart total | 15 | Quantity is included in subtotal and shipping uses the correct subtotal. |
| Duplicate checkout | 15 | One submission guard; repeated clicks cannot create multiple orders. |
| Email validation | 15 | Malformed domain rejected; valid common email accepted. |
| Stale success | 15 | Previous success cleared on a new checkout attempt or cart change. |

## Test and validation — 20 points

| Area | Points | Criteria |
|---|---:|---|
| Playwright suite | 10 | All provided tests pass after fixes. |
| Evidence | 10 | Candidate provides command output, root causes, and changed files. |

## Code quality — 15 points

| Area | Points | Criteria |
|---|---:|---|
| Root-cause fix | 5 | Fixes behavior rather than patching only test values. |
| Maintainability | 5 | Clear names, no unnecessary casts or hacks, existing patterns preserved. |
| Reliability | 5 | Async state and UI state remain consistent under repeated interactions. |

## Communication — 5 points

| Area | Points | Criteria |
|---|---:|---|
| Explanation | 5 | Concise explanation of causes, changes, and validation. |

## Score bands

- 90–100: Excellent, complete and robust.
- 80–89: Strong, minor omissions.
- 70–79: Adequate, some gaps or weak evidence.
- 60–69: Partial, multiple issues or incomplete validation.
- Below 60: Insufficient.
