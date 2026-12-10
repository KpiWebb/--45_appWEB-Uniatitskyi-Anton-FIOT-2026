import { products } from "./data.js";
import { addToCart } from "./cart.js";
import { initCartUI, renderCart } from "./cart-ui.js";

const PER_PAGE = 3;
let currentPage = 1;

const list = document.getElementById("product-list");
const pagination = document.getElementById("pagination");
const totalPages = Math.ceil(products.length / PER_PAGE);

function renderCatalog() {
  const start = (currentPage - 1) * PER_PAGE;
  const pageItems = products.slice(start, start + PER_PAGE);

  list.innerHTML = pageItems
    .map(
      ({ id, name, category, price }) => `
    <li class="product-card" data-id="${id}">
      <h3>${name}</h3>
      <p class="product-category">${category}</p>
      <p class="product-price">${price.toLocaleString("uk-UA")} грн</p>
      <button type="button" class="add-to-cart">У кошик</button>
    </li>`
    )
    .join("");
}

function renderPagination() {
  let html = `<button type="button" class="page-btn" data-page="${currentPage - 1}" ${currentPage === 1 ? "disabled" : ""}>‹</button>`;
  for (let page = 1; page <= totalPages; page += 1) {
    html += `<button type="button" class="page-btn${page === currentPage ? " active" : ""}" data-page="${page}">${page}</button>`;
  }
  html += `<button type="button" class="page-btn" data-page="${currentPage + 1}" ${currentPage === totalPages ? "disabled" : ""}>›</button>`;
  pagination.innerHTML = html;
}

function goToPage(page) {
  if (page < 1 || page > totalPages) return;
  currentPage = page;
  renderCatalog();
  renderPagination();
}


document.body.insertAdjacentHTML(
  "beforeend",
  `
  <dialog class="product-dialog" aria-labelledby="product-dialog-title">
    <h2 id="product-dialog-title"></h2>
    <p class="product-dialog-category"></p>
    <p class="product-dialog-description"></p>
    <p class="product-dialog-price"></p>
    <button type="button" class="product-dialog-close">Закрити</button>
  </dialog>`
);

const dialog = document.querySelector(".product-dialog");

function openProduct(product) {
  dialog.querySelector("#product-dialog-title").textContent = product.name;
  dialog.querySelector(".product-dialog-category").textContent = product.category;
  dialog.querySelector(".product-dialog-description").textContent = product.description;
  dialog.querySelector(".product-dialog-price").textContent =
    `Ціна: ${product.price.toLocaleString("uk-UA")} грн`;
  dialog.showModal();
}

dialog.querySelector(".product-dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});


list.addEventListener("click", (event) => {
  const card = event.target.closest(".product-card");
  if (!card || !list.contains(card)) return;

  const id = Number(card.dataset.id);

  if (event.target.closest(".add-to-cart")) {
    addToCart(id);
    renderCart();
    return;
  }

  const product = products.find((item) => item.id === id);
  if (product) openProduct(product);
});

pagination.addEventListener("click", (event) => {
  const button = event.target.closest("[data-page]");
  if (!button || button.disabled) return;
  goToPage(Number(button.dataset.page));
});


renderCatalog();
renderPagination();
initCartUI();
