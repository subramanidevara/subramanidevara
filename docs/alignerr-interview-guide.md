# Alignerr Interview Guide

## Interview purpose

Use this guide to assess whether a candidate can diagnose, fix, explain, and validate frontend behavior with an AI-assisted workflow.

## Opening prompts

1. "Describe the four bugs in your own words before changing code."
2. "Which bug would you fix first, and why?"
3. "What evidence did the baseline tests provide?"

## Technical follow-ups

### Cart total

- Why does quantity need to be included in subtotal?
- How should shipping be calculated after the subtotal changes?
- What edge cases should be tested for quantity zero or removal?

### Duplicate checkout

- Why is disabling only the button insufficient in some implementations?
- What state should guard asynchronous submission?
- How should the UI recover after an error or timeout?

### Email validation

- Why is a simple regex fragile?
- What malformed addresses should a validator reject?
- What valid addresses might a stricter validator accidentally reject?

### Stale success

- When should success state be cleared?
- Is clearing on cart change enough, or should it clear on every new checkout attempt?
- How should success and error messages coexist?

## AI-assisted workflow prompts

1. "Show how you used AI assistance without accepting the first answer."
2. "Which AI suggestion did you reject, and why?"
3. "How did you verify a suggestion against the actual DOM and test behavior?"
4. "What would you ask an AI to inspect next if the tests still failed?"

## Evaluation signals

- Candidate identifies root causes rather than matching test strings.
- Candidate preserves normal storefront behavior.
- Candidate uses tests as evidence, not as a replacement for reasoning.
- Candidate explains async state and repeated interaction risks.
- Candidate communicates uncertainty and verifies assumptions.

## Closing questions

1. "What would you change in the test suite to cover more edge cases?"
2. "How would you structure the checkout logic for a real backend?"
3. "Which fix has the highest regression risk?"
