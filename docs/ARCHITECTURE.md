# Architecture

## Runtime

`server.js` creates an Express application, serves `public/` as static files, exposes `GET /health`, and listens on `0.0.0.0:3000`. The explicit IPv4 wildcard binding allows Codespaces port forwarding to reach the server. There is no database or backend checkout service. Checkout completion is simulated in the browser.

## Frontend

- `public/index.html` defines the dashboard, shop, cart, checkout, and evaluation sections.
- `public/style.css` provides the visual system and responsive breakpoints for desktop, tablet, mobile, and narrow mobile screens.
- `public/app.js` owns product rendering, cart state, quantity changes, subtotal/shipping/total calculations, email validation, checkout submission state, order count, and status messages.

## State and behavior

The cart is an in-memory array. Each item has a product ID, unit price, name, and quantity. `calculateSubtotal()` multiplies unit price by quantity. Shipping is free for a subtotal of $75 or more and is $7.50 for positive subtotals below $75.

Checkout uses `isSubmitting` as a synchronous guard. The submit handler sets it before the 400 ms simulated processing timeout and disables the button. Repeated submit events return immediately. On completion, the order count increments, success is shown, cart is cleared, and submission state is released.

Email validation checks local-part structure, domain length, consecutive dots, label length, label characters, and a minimum two-label domain. Valid common addresses, tagged addresses, and multi-label domains remain accepted.

A new checkout attempt clears the success message before validation. This prevents stale success from appearing alongside a current error.

## Test architecture

`playwright.config.js` starts `npm run dev`, waits for `/health`, and runs Chromium tests from `tests/`. Tests navigate to `/`, interact with deterministic accessible names and IDs, and assert visible behavior.

The suite covers the four primary bugs plus zero-quantity removal, exact and below-threshold shipping, valid tagged/multi-label email, malformed domain labels, consecutive-dot local-part rejection, empty-cart checkout errors, and a 390×844 mobile dashboard with no horizontal overflow.

## Evaluation architecture

`evaluation/` contains manual task definitions, a scoring rubric, interview demo steps, reviewer feedback, actual test results, and JSON task records. The framework records evidence without requiring a model API.
