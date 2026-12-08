"use client";

import { useSyncExternalStore } from "react";
import { findVariant } from "@/lib/products";
import { site } from "@/lib/site";

/**
 * Tiny client-side cart store (no dependencies) persisted to localStorage.
 * Lines only hold a variant id + quantity; product data is resolved from the
 * catalog so prices always reflect the current data layer.
 */
export type CartLine = { variantId: string; quantity: number };

type CartState = {
  lines: CartLine[];
  isOpen: boolean;
  hydrated: boolean;
  /** Increments on every add so UI can play a "bump" animation */
  lastAddedAt: number;
};

const STORAGE_KEY = "icarus-cart-v1";
const MAX_QTY = 20;

let state: CartState = { lines: [], isOpen: false, hydrated: false, lastAddedAt: 0 };
const listeners = new Set<() => void>();
const serverSnapshot: CartState = state;

function emit() {
  listeners.forEach((l) => l());
}

function setState(next: Partial<CartState>, persist = true) {
  state = { ...state, ...next };
  if (persist && typeof window !== "undefined") {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.lines));
    } catch {
      /* storage unavailable (private mode): cart still works in memory */
    }
  }
  emit();
}

function hydrate() {
  if (state.hydrated || typeof window === "undefined") return;
  let lines: CartLine[] = [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        lines = parsed
          .filter(
            (l): l is CartLine =>
              typeof l?.variantId === "string" &&
              Number.isInteger(l?.quantity) &&
              l.quantity > 0 &&
              findVariant(l.variantId) !== null,
          )
          .map((l) => ({ ...l, quantity: Math.min(l.quantity, MAX_QTY) }));
      }
    }
  } catch {
    lines = [];
  }
  state = { ...state, lines, hydrated: true };
  emit();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  if (!state.hydrated) queueMicrotask(hydrate);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      state = { ...state, hydrated: false };
      hydrate();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export const cart = {
  add(variantId: string, quantity = 1, open = true) {
    const existing = state.lines.find((l) => l.variantId === variantId);
    const lines = existing
      ? state.lines.map((l) =>
          l.variantId === variantId
            ? { ...l, quantity: Math.min(l.quantity + quantity, MAX_QTY) }
            : l,
        )
      : [...state.lines, { variantId, quantity: Math.min(quantity, MAX_QTY) }];
    setState({ lines, lastAddedAt: Date.now(), isOpen: open ? true : state.isOpen });
  },
  setQuantity(variantId: string, quantity: number) {
    if (quantity <= 0) return cart.remove(variantId);
    setState({
      lines: state.lines.map((l) =>
        l.variantId === variantId ? { ...l, quantity: Math.min(quantity, MAX_QTY) } : l,
      ),
    });
  },
  remove(variantId: string) {
    setState({ lines: state.lines.filter((l) => l.variantId !== variantId) });
  },
  clear() {
    setState({ lines: [] });
  },
  open() {
    setState({ isOpen: true }, false);
  },
  close() {
    setState({ isOpen: false }, false);
  },
  maxQuantity: MAX_QTY,
};

export function useCart() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => serverSnapshot,
  );
}

export function getCartTotals(lines: CartLine[]) {
  const detailed = lines
    .map((line) => {
      const found = findVariant(line.variantId);
      if (!found) return null;
      const unit = Number(found.variant.price.amount);
      return { ...line, ...found, lineTotal: unit * line.quantity };
    })
    .filter((l): l is NonNullable<typeof l> => l !== null);
  const subtotal = detailed.reduce((sum, l) => sum + l.lineTotal, 0);
  const count = detailed.reduce((sum, l) => sum + l.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= site.freeShippingThreshold ? 0 : 5.99;
  return {
    lines: detailed,
    subtotal,
    count,
    shipping,
    total: subtotal + shipping,
    toFreeShipping: Math.max(0, site.freeShippingThreshold - subtotal),
  };
}
