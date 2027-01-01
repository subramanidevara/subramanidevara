# Interview Demo

## Demo flow

1. Start `npm run dev` and open `http://127.0.0.1:3000`.
2. Add two Arc Desk Lamps and show subtotal/total `$99.98`.
3. Add one lamp, enter `buyer@example.com`, and rapidly submit twice. Show one completed order.
4. Submit `buyer@bar..com` and `buyer@-bar.com`; show validation errors and zero orders.
5. Submit `buyer+tag@example.co.uk`; show a valid checkout.
6. Complete a checkout, then start another attempt with an empty email. Show prior success cleared.
7. Run `npm test` and explain the actual pass/fail count.
8. Open `playwright-report/index.html` after `npm run test:report`.
9. Show the mobile viewport test, empty-cart error, below-threshold shipping, and consecutive-dot local-part rejection.

## Interview prompts

- Which state controls duplicate submission?
- Why does quantity belong in subtotal calculation?
- Why is a simple regex insufficient for domain labels?
- When should stale success be cleared?
- Which edge case would you add next?
- How would a real backend change the checkout state model?

## AI integration status

AI evaluation is **manual**, not genuinely integrated with an AI model. The repository does not call OpenAI, Anthropic, GitHub Models, or another model API. Task records, scoring, reviewer feedback, and test results are stored as evidence for a human reviewer to assess. A future genuine integration would require a model provider, prompt/version records, API credentials managed outside Git, deterministic input/output capture, model call logging, and a separate automated grader with human review.

No model credentials are included in this repository.
