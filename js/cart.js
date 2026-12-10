const STORAGE_KEY = "techstore-cart";

function read() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function write(cart) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

export function getCart() {
  return read();
}

export function addToCart(id) {
  const cart = read();
  const item = cart.find((entry) => entry.id === id);
  if (item) item.qty += 1;
  else cart.push({ id, qty: 1 });
  write(cart);
}

export function changeQty(id, delta) {
  const cart = read();
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;
  item.qty += delta;
  write(item.qty > 0 ? cart : cart.filter((entry) => entry.id !== id));
}

export function removeFromCart(id) {
  write(read().filter((entry) => entry.id !== id));
}

export function clearCart() {
  localStorage.removeItem(STORAGE_KEY);
}
