/* ---------- ЛР6. Делегування подій: модальне вікно з описом товару ---------- */

(function () {
  const products = [
    {
      id: 1,
      name: "Lenovo ThinkBook 14",
      category: "Ноутбуки та ПК",
      price: 32999,
      description:
        "Ділової ноутбук із процесором Intel Core i7, 32 GB оперативної пам'яті та SSD на 1 TB. Версія без TrackPoint, підходить для роботи й навчання.",
    },
    {
      id: 2,
      name: "iPhone 15",
      category: "Смартфони",
      price: 40000,
      description:
        "Смартфон з OLED-дисплеєм 6,1 дюйма, основною камерою 48 Мп і зарядкою через USB-C.",
    },
    {
      id: 3,
      name: "Samsung Galaxy S24",
      category: "Смартфони",
      price: 35000,
      description:
        "Флагманський Android-смартфон із яскравим AMOLED-екраном 120 Гц, потужним процесором і функціями на базі ШІ.",
    },
    {
      id: 4,
      name: "Sony WH-1000XM5",
      category: "Аудіотехніка",
      price: 12000,
      description:
        "Бездротові накладні навушники з ефективним шумозаглушенням і автономністю до 30 годин.",
    },
    {
      id: 5,
      name: "Kingston Fury 16 GB DDR5",
      category: "Комплектуючі",
      price: 2800,
      description:
        "Модуль оперативної пам'яті DDR5 на 16 GB для настільних ПК, підтримує розгін і має радіатор для охолодження.",
    },
  ];

  const list = document.getElementById("product-list");
  if (!list) return;

  const TEMPLATE = `
    <dialog class="product-dialog" aria-labelledby="product-dialog-title">
      <h2 id="product-dialog-title"></h2>
      <p class="product-dialog-category"></p>
      <p class="product-dialog-description"></p>
      <p class="product-dialog-price"></p>
      <button type="button" class="product-dialog-close">Закрити</button>
    </dialog>`;

  document.body.insertAdjacentHTML("beforeend", TEMPLATE);

  const dialog = document.querySelector(".product-dialog");
  const titleEl = dialog.querySelector("#product-dialog-title");
  const categoryEl = dialog.querySelector(".product-dialog-category");
  const descriptionEl = dialog.querySelector(".product-dialog-description");
  const priceEl = dialog.querySelector(".product-dialog-price");

  function openProduct(product) {
    titleEl.textContent = product.name;
    categoryEl.textContent = product.category;
    descriptionEl.textContent = product.description;
    priceEl.textContent = `Ціна: ${product.price.toLocaleString("uk-UA")} грн`;
    dialog.showModal();
  }

  list.addEventListener("click", (event) => {
    const card = event.target.closest(".product-card");
    if (!card || !list.contains(card)) return;

    const product = products.find((item) => item.id === Number(card.dataset.id));
    if (!product) return;

    openProduct(product);
  });

  dialog.querySelector(".product-dialog-close").addEventListener("click", () => {
    dialog.close();
  });

  // Клік по затемненому фону закриває вікно
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
})();