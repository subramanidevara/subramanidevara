const PRODUCTS = [
  { id: "desk-lamp", name: "Arc Desk Lamp", description: "Warm, focused light for a calm workspace.", price: 49.99, icon: "⌁" },
  { id: "travel-mug", name: "Travel Mug", description: "A leak-resistant mug for the daily commute.", price: 19.95, icon: "◒" },
  { id: "notebook", name: "Linen Notebook", description: "A lay-flat notebook for ideas and plans.", price: 12.5, icon: "▤" }
];

const cart = [];
let completedOrders = 0;
let isSubmitting = false;

const productsElement = document.querySelector("#products");
const cartItemsElement = document.querySelector("#cart-items");
const cartCountElement = document.querySelector("#cart-count");
const cartSummaryElement = document.querySelector("#cart-summary");
const subtotalElement = document.querySelector("#subtotal");
const shippingElement = document.querySelector("#shipping");
const totalElement = document.querySelector("#total");
const checkoutForm = document.querySelector("#checkout-form");
const emailInput = document.querySelector("#email");
const emailErrorElement = document.querySelector("#email-error");
const successMessageElement = document.querySelector("#success-message");
const statusMessageElement = document.querySelector("#status-message");
const checkoutButton = document.querySelector("#checkout-button");
const orderCountElement = document.querySelector("#order-count");
const copyCommandButton = document.querySelector("#copy-command");
const testCommandElement = document.querySelector("#test-command");

function formatCurrency(amount) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(amount);
}

function getCartQuantity() {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function calculateSubtotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function calculateShipping(subtotal) {
  return subtotal > 0 && subtotal < 75 ? 7.5 : 0;
}

function renderProducts() {
  productsElement.innerHTML = PRODUCTS.map((product) => `
    <article class="product-card">
      <div class="product-art" aria-hidden="true">${product.icon}</div>
      <div class="product-content">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-footer">
          <span class="price">${formatCurrency(product.price)}</span>
          <button class="add-button" type="button" data-add="${product.id}" aria-label="Add ${product.name} to cart">+ Add to cart</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderCart() {
  const quantity = getCartQuantity();
  const subtotal = calculateSubtotal();
  const shipping = calculateShipping(subtotal);

  cartCountElement.textContent = `${quantity} ${quantity === 1 ? "item" : "items"}`;
  cartSummaryElement.textContent = quantity
    ? `${quantity} ${quantity === 1 ? "item" : "items"} in your cart.`
    : "Your cart is empty.";
  subtotalElement.textContent = formatCurrency(subtotal);
  shippingElement.textContent = formatCurrency(shipping);
  totalElement.textContent = formatCurrency(subtotal + shipping);

  if (!cart.length) {
    cartItemsElement.innerHTML = '<p class="empty-cart">Your cart is empty. Add a product above.</p>';
    return;
  }

  cartItemsElement.innerHTML = cart.map((item) => `
    <article class="cart-item">
      <div>
        <h3>${item.name}</h3>
        <p>${formatCurrency(item.price)} each</p>
      </div>
      <div class="quantity-controls" aria-label="Quantity for ${item.name}">
        <button type="button" data-decrease="${item.id}" aria-label="Decrease ${item.name} quantity">−</button>
        <span aria-live="polite">${item.quantity}</span>
        <button type="button" data-increase="${item.id}" aria-label="Increase ${item.name} quantity">+</button>
      </div>
      <span class="item-line-total">${formatCurrency(item.price * item.quantity)}</span>
    </article>
  `).join("");
}

function addToCart(productId) {
  const product = PRODUCTS.find((candidate) => candidate.id === productId);
  if (!product) return;
  const existing = cart.find((item) => item.id === productId);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  renderCart();
}

function changeQuantity(productId, delta) {
  const item = cart.find((candidate) => candidate.id === productId);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) cart.splice(cart.indexOf(item), 1);
  renderCart();
}

function isValidEmail(email) {
  const parts = email.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (
    !local ||
    local.length > 64 ||
    local.startsWith(".") ||
    local.endsWith(".") ||
    local.includes("..") ||
    !/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local)
  ) return false;
  if (!domain || domain.length > 253 || domain.includes("..")) return false;
  const labels = domain.split(".");
  if (labels.length < 2) return false;
  return labels.every((label) =>
    label.length > 0 &&
    label.length <= 63 &&
    /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(label)
  );
}

function submitCheckout() {
  if (isSubmitting) return;
  const email = emailInput.value.trim();
  emailErrorElement.textContent = "";
  successMessageElement.textContent = "";

  if (!email || !isValidEmail(email)) {
    emailErrorElement.textContent = "Enter a valid email address.";
    return;
  }
  if (!cart.length) {
    emailErrorElement.textContent = "Add at least one item before checkout.";
    return;
  }

  isSubmitting = true;
  checkoutButton.disabled = true;
  checkoutButton.textContent = "Processing...";
  setTimeout(() => {
    completedOrders += 1;
    orderCountElement.textContent = `Completed orders: ${completedOrders}`;
    successMessageElement.textContent = `Order ${completedOrders} confirmed for ${email}.`;
    statusMessageElement.classList.add("success");
    cart.splice(0, cart.length);
    isSubmitting = false;
    checkoutButton.disabled = false;
    checkoutButton.innerHTML = '<span>Complete checkout</span><span aria-hidden="true">→</span>';
    renderCart();
  }, 400);
}

productsElement.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (button) addToCart(button.dataset.add);
});

cartItemsElement.addEventListener("click", (event) => {
  const increaseButton = event.target.closest("[data-increase]");
  const decreaseButton = event.target.closest("[data-decrease]");
  if (increaseButton) changeQuantity(increaseButton.dataset.increase, 1);
  if (decreaseButton) changeQuantity(decreaseButton.dataset.decrease, -1);
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  submitCheckout();
});

copyCommandButton.addEventListener("click", async () => {
  await navigator.clipboard.writeText(testCommandElement.textContent);
  copyCommandButton.textContent = "Copied";
  setTimeout(() => {
    copyCommandButton.textContent = "Copy command";
  }, 1200);
});

renderProducts();
renderCart();
