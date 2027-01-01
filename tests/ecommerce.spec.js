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
