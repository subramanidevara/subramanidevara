# BugFix Lab

BugFix Lab is a local Express and Playwright e-commerce testing dashboard. It provides a deterministic storefront for reproducing four frontend defects, validating fixes, and practicing AI-assisted coding evaluation.

## What is included

- Express static server and `/health` endpoint
- Responsive e-commerce dashboard with shop, cart, checkout, and evaluation surfaces
- Four deterministic regression targets
- Playwright Chromium regression and edge-case suite
- Manual AI coding evaluation framework with task records, scoring, reviewer feedback, and test results

## Quick start

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000` and verify `http://127.0.0.1:3000/health` returns `{"status":"ok"}`.

## Codespaces browser access

1. Open the Codespaces Ports panel.
2. Find port `3000` and confirm visibility is `Public` or `Private` as intended.
3. Click the globe/Open in Browser action for port 3000.
4. The URL format is `https://<codespace-name>-3000.app.github.dev`.

Public visibility permits unauthenticated access. Private requires GitHub-authenticated access. `org` limits access to the organization. Visibility controls authentication, not DNS resolution. If the host browser shows NXDOMAIN, use the Ports panel action again, try a private/incognito window, clear browser DNS/socket cache, or temporarily disable VPN/proxy. Host-browser DNS cannot be verified by a server-side curl.

## Commands

```bash
npm start            # start Express on 0.0.0.0:3000
npm run dev          # development alias for Express on 0.0.0.0:3000
npm test             # run the complete Playwright suite
npm run test:e2e     # alias for the complete Playwright suite
npm run test:report  # run tests and generate playwright-report/index.html
```

## Four bug targets

1. Cart subtotal ignores quantity.
2. Rapid repeated checkout can create duplicate orders.
3. Permissive email validation accepts malformed domains.
4. A previous success message remains after a new checkout attempt.

The current frontend implementation preserves the working fixes for all four targets. The Playwright suite verifies the primary regressions and additional edge cases.

## Evaluation framework

- [Evaluation tasks](evaluation/TASKS.md)
- [Scoring rubric](evaluation/SCORING_RUBRIC.md)
- [Interview demo](evaluation/INTERVIEW_DEMO.md)
- [Reviewer feedback](evaluation/REVIEWER_FEEDBACK.md)
- [Actual test results](evaluation/TEST_RESULTS.md)
- [Task records](evaluation/records)

AI evaluation is currently **manual**. The framework records evidence and reviewer feedback but does not call an AI model API or automatically grade a model output. The integration status is documented in [Interview demo](evaluation/INTERVIEW_DEMO.md#ai-integration-status).

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Setup](docs/SETUP.md)
- [Existing interview guide](docs/alignerr-interview-guide.md)
