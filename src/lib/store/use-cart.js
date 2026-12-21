"use client";

import { useSyncExternalStore } from "react";

import { MAX_ITEM_QUANTITY } from "./order-input";

const STORAGE_KEY = "cf-cart";
const CHANGE_EVENT = "cf-cart-change";
const EMPTY = [];

let cachedRaw;
let cachedItems = EMPTY;

function isCartItem(item) {
  return (
    item &&
    typeof item.productId === "string" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0 &&
    Number.isInteger(item.price)
  );
}

function readCart() {
  let raw = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return cachedItems;
  }

  if (raw === cachedRaw) return cachedItems;
  cachedRaw = raw;

  try {
    const parsed = JSON.parse(raw ?? "[]");
    cachedItems = Array.isArray(parsed) ? parsed.filter(isCartItem) : EMPTY;
  } catch {
    cachedItems = EMPTY;
  }
  return cachedItems;
}

function writeCart(items) {
  try {
    if (items.length === 0) window.localStorage.removeItem(STORAGE_KEY);
    else window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    cachedRaw = undefined;
    cachedItems = items;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

function limitFor(item) {
  const stock = Number.isInteger(item.stock) ? item.stock : MAX_ITEM_QUANTITY;
  return Math.max(0, Math.min(MAX_ITEM_QUANTITY, stock));
}

export function addToCart(product, quantity = 1) {
  const items = readCart();
  const current = items.find((item) => item.productId === product.id);
  const next = {
    productId: product.id,
    name: product.name,
    code: product.code,
    price: product.price,
    image: product.images?.[0] ?? null,
    stock: product.stock,
    quantity: (current?.quantity ?? 0) + quantity,
  };
  next.quantity = Math.min(next.quantity, limitFor(next));
  if (next.quantity < 1) return;

  writeCart(
    current
      ? items.map((item) => (item.productId === product.id ? next : item))
      : [...items, next]
  );
}

export function updateCartItem(productId, quantity) {
  const items = readCart();
  if (quantity < 1) {
    writeCart(items.filter((item) => item.productId !== productId));
    return;
  }
  writeCart(
    items.map((item) =>
      item.productId === productId
        ? { ...item, quantity: Math.min(Math.floor(quantity), limitFor(item)) }
        : item
    )
  );
}

export function removeFromCart(productId) {
  writeCart(readCart().filter((item) => item.productId !== productId));
}

export function clearCart() {
  writeCart(EMPTY);
}

export async function checkout(customer) {
  const items = readCart();

  let response;
  try {
    response = await fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...customer,
        items: items.map(({ productId, quantity }) => ({ productId, quantity })),
      }),
    });
  } catch {
    return { ok: false, error: "Sem conexão. Tente novamente." };
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    return { ok: false, error: result.error ?? "Não foi possível enviar o pedido.", ...result };
  }

  clearCart();
  return { ok: true, ...result };
}

export function useCart() {
  const items = useSyncExternalStore(subscribe, readCart, () => EMPTY);

  return {
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    add: addToCart,
    update: updateCartItem,
    remove: removeFromCart,
    clear: clearCart,
    checkout,
  };
}
