"use client";

import { useMemo, useSyncExternalStore } from "react";
import { products } from "../data/catalog";

const KEY = "regaloya-store-v1";
const EVENT = "regaloya-store-change";
const EMPTY = '{"cart":{},"favorites":[]}';
let memory = EMPTY;
let memoryOnly = false;

function getSnapshot() {
  if (memoryOnly) return memory;
  try {
    return window.localStorage.getItem(KEY) ?? EMPTY;
  } catch {
    return memory;
  }
}

function getServerSnapshot() {
  return EMPTY;
}

function subscribe(listener) {
  function handleStorage(event) {
    if (event.key === KEY || event.key === null) listener();
  }

  window.addEventListener("storage", handleStorage);
  window.addEventListener(EVENT, listener);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(EVENT, listener);
  };
}

function parse(raw) {
  try {
    const saved = JSON.parse(raw);
    const validIds = new Set(products.map(p => p.id));
    const cart = Object.fromEntries(
      Object.entries(saved?.cart ?? {}).filter(([id, quantity]) =>
        validIds.has(Number(id)) && Number.isSafeInteger(quantity) && quantity > 0
      )
    );
    const favorites = Array.isArray(saved?.favorites)
      ? [...new Set(saved.favorites.filter(id => validIds.has(id)))]
      : [];
    return { cart, favorites };
  } catch {
    return { cart: {}, favorites: [] };
  }
}

function updateStore(updater) {
  const current = parse(getSnapshot());
  memory = JSON.stringify(updater(current));
  try {
    window.localStorage.setItem(KEY, memory);
    memoryOnly = false;
  } catch {
    memoryOnly = true;
  }
  window.dispatchEvent(new Event(EVENT));
}

export function useShopStore() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return useMemo(() => parse(snapshot), [snapshot]);
}

export function updateQuantity(id, delta) {
  if (!products.some(product => product.id === id)) return;
  updateStore(state => {
    const cart = { ...state.cart };
    const next = (cart[id] || 0) + delta;
    if (next <= 0) delete cart[id];
    else cart[id] = next;
    return { ...state, cart };
  });
}

export function toggleFavorite(id) {
  if (!products.some(product => product.id === id)) return;
  updateStore(state => ({
    ...state,
    favorites: state.favorites.includes(id)
      ? state.favorites.filter(item => item !== id)
      : [...state.favorites, id],
  }));
}
