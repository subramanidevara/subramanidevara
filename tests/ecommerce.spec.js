const { test, expect } = require("@playwright/test");

async function addLamp(page, quantity = 1) {
  await page.goto("/");
  const addButton = page.getByRole("button", { name: "Add Arc Desk Lamp to cart" });
  for (let index = 0; index < quantity; index += 1) await addButton.click();
}

test("cart total uses quantity", async ({ page }) => {
  await addLamp(page, 2);
  await expect(page.locator("#subtotal")).toHaveText("$99.98");
  await expect(page.locator("#total")).toHaveText("$99.98");
});

test("checkout prevents duplicate submissions", async ({ page }) => {
  await addLamp(page);
  await page.locator("#email").fill("buyer@example.com");
  await page.locator("#checkout-button").dblclick();
  await expect(page.locator("#order-count")).toHaveText("Completed orders: 1");
});

test("email validation rejects malformed domain", async ({ page }) => {
  await addLamp(page);
  await page.locator("#email").fill("buyer@bar..com");
  await page.locator("#checkout-button").click();
  await expect(page.locator("#email-error")).toHaveText("Enter a valid email address.");
  await expect(page.locator("#order-count")).toHaveText("Completed orders: 0");
});

test("a new checkout attempt clears stale success", async ({ page }) => {
  await addLamp(page);
  await page.locator("#email").fill("buyer@example.com");
  await page.locator("#checkout-button").click();
  await expect(page.locator("#success-message")).toContainText("Order 1 confirmed");

  await page.getByRole("button", { name: "Add Arc Desk Lamp to cart" }).click();
  await page.locator("#email").fill("");
  await page.locator("#checkout-button").click();
  await expect(page.locator("#email-error")).toHaveText("Enter a valid email address.");
  await expect(page.locator("#success-message")).toBeEmpty();
});

test("removing the final quantity resets subtotal and total", async ({ page }) => {
  await addLamp(page, 2);
  const decrease = page.getByRole("button", { name: "Decrease Arc Desk Lamp quantity" });
  await decrease.click();
  await decrease.click();
  await expect(page.locator("#cart-count")).toHaveText("0 items");
  await expect(page.locator("#subtotal")).toHaveText("$0.00");
  await expect(page.locator("#shipping")).toHaveText("$0.00");
  await expect(page.locator("#total")).toHaveText("$0.00");
});

test("shipping is free at the exact free-shipping threshold", async ({ page }) => {
  await page.goto("/");
  const addNotebook = page.getByRole("button", { name: "Add Linen Notebook to cart" });
  for (let index = 0; index < 6; index += 1) await addNotebook.click();
  await expect(page.locator("#subtotal")).toHaveText("$75.00");
  await expect(page.locator("#shipping")).toHaveText("$0.00");
  await expect(page.locator("#total")).toHaveText("$75.00");
});

test("valid tagged email with a multi-label domain completes checkout", async ({ page }) => {
  await addLamp(page);
  await page.locator("#email").fill("buyer+tag@example.co.uk");
  await page.locator("#checkout-button").click();
  await expect(page.locator("#success-message")).toContainText("Order 1 confirmed for buyer+tag@example.co.uk.");
  await expect(page.locator("#order-count")).toHaveText("Completed orders: 1");
});

test("domain label beginning with a hyphen is rejected", async ({ page }) => {
  await addLamp(page);
  await page.locator("#email").fill("buyer@-bar.com");
  await page.locator("#checkout-button").click();
  await expect(page.locator("#email-error")).toHaveText("Enter a valid email address.");
  await expect(page.locator("#order-count")).toHaveText("Completed orders: 0");
});

test("dashboard lists all products and fits a mobile viewport", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator("#hero-heading")).toBeVisible();
  await expect(page.locator(".product-card")).toHaveCount(3);
  await expect(page.getByRole("heading", { name: "Arc Desk Lamp" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Travel Mug" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Linen Notebook" })).toBeVisible();
  const hasHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  expect(hasHorizontalOverflow).toBe(false);
});

test("checkout rejects an empty cart with a useful error", async ({ page }) => {
  await page.goto("/");
  await page.locator("#email").fill("buyer@example.com");
  await page.locator("#checkout-button").click();
  await expect(page.locator("#email-error")).toHaveText("Add at least one item before checkout.");
  await expect(page.locator("#order-count")).toHaveText("Completed orders: 0");
});

test("shipping is charged below the free-shipping threshold", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Add Travel Mug to cart" }).click();
  await expect(page.locator("#subtotal")).toHaveText("$19.95");
  await expect(page.locator("#shipping")).toHaveText("$7.50");
  await expect(page.locator("#total")).toHaveText("$27.45");
});

test("email local-part with consecutive dots is rejected", async ({ page }) => {
  await addLamp(page);
  await page.locator("#email").fill("buyer..tag@example.com");
  await page.locator("#checkout-button").click();
  await expect(page.locator("#email-error")).toHaveText("Enter a valid email address.");
  await expect(page.locator("#order-count")).toHaveText("Completed orders: 0");
});
