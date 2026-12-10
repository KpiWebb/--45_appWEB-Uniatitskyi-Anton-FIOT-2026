import { products } from "./data.js";
import { getCart, changeQty, removeFromCart, clearCart } from "./cart.js";

const listEl = document.getElementById("cart-list");
const totalEl = document.getElementById("cart-total");
const countEl = document.getElementById("cart-count");
const clearBtn = document.getElementById("cart-clear");

const format = (value) => value.toLocaleString("uk-UA");

export function renderCart() {
  const rows = getCart()
    .map(({ id, qty }) => ({ product: products.find((p) => p.id === id), qty }))
    .filter(({ product }) => product);

  if (rows.length === 0) {
    listEl.innerHTML = '<li class="cart-empty">Кошик порожній</li>';
  } else {
    listEl.innerHTML = rows
      .map(
        ({ product, qty }) => `
      <li class="cart-item" data-id="${product.id}">
        <span class="cart-item-name">${product.name}</span>
        <span class="cart-item-sum">${format(product.price * qty)} грн</span>
        <span class="cart-item-controls">
          <button type="button" class="qty-btn" data-action="dec" aria-label="Менше">−</button>
          <span class="cart-item-qty">${qty}</span>
          <button type="button" class="qty-btn" data-action="inc" aria-label="Більше">+</button>
          <button type="button" class="qty-btn qty-remove" data-action="remove" aria-label="Видалити">×</button>
        </span>
      </li>`
      )
      .join("");
  }

  const total = rows.reduce((sum, { product, qty }) => sum + product.price * qty, 0);
  const count = rows.reduce((sum, { qty }) => sum + qty, 0);
  totalEl.textContent = `Разом: ${format(total)} грн`;
  countEl.textContent = count;
  clearBtn.hidden = rows.length === 0;
}

export function initCartUI() {
  listEl.addEventListener("click", (event) => {
    const button = event.target.closest("[data-action]");
    if (!button) return;

    const id = Number(button.closest(".cart-item").dataset.id);
    const { action } = button.dataset;

    if (action === "inc") changeQty(id, 1);
    if (action === "dec") changeQty(id, -1);
    if (action === "remove") removeFromCart(id);
    renderCart();
  });

  clearBtn.addEventListener("click", () => {
    clearCart();
    renderCart();
  });

  renderCart();
}
