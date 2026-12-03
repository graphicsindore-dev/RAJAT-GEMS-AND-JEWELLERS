import { demoProducts } from "../catalogue/products";

export type CartItem = Readonly<{
  productId: string;
  quantity: number;
}>;

// Cart lives in the browser (localStorage), there is no server or login.
// Only productId + quantity is saved, the product details come from products.ts.
const storageKey = "rajat-gems-enquiry-cart";
// localStorage does not fire "storage" in the same tab, so we send our own event
// after every change. The header badge and cart page listen to it.
export const cartChangedEvent = "rajat-gems-cart-changed";
const maximumQuantity = 99;
// Used to drop ids that no longer exist in the catalogue (old/edited cart data).
const knownProductIds = new Set(demoProducts.map((product) => product.slug));

// Clean whatever is stored before using it: skips broken entries and merges
// duplicate products into one line. Returns [] if the data is not an array.
function normalizeCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];

  const normalized = new Map<string, number>();
  for (const entry of value) {
    if (typeof entry !== "object" || entry === null) continue;

    const productId = "productId" in entry ? entry.productId : undefined;
    const quantity = "quantity" in entry ? entry.quantity : undefined;
    if (
      typeof productId !== "string" ||
      !knownProductIds.has(productId) ||
      typeof quantity !== "number" ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      continue;
    }

    normalized.set(productId, Math.min(maximumQuantity, (normalized.get(productId) ?? 0) + quantity));
  }

  return [...normalized.entries()].map(([productId, quantity]) => ({ productId, quantity }));
}

export function readCartItems(): CartItem[] {
  // Next renders on the server first, where window does not exist
  if (typeof window === "undefined") return [];

  try {
    const stored = window.localStorage.getItem(storageKey);
    return stored ? normalizeCart(JSON.parse(stored)) : [];
  } catch {
    return [];
  }
}

// Returns false if saving failed (for example private mode or storage full).
function writeCartItems(items: readonly CartItem[]): boolean {
  if (typeof window === "undefined") return false;

  try {
    window.localStorage.setItem(storageKey, JSON.stringify(items));
    window.dispatchEvent(new Event(cartChangedEvent));
    return true;
  } catch {
    return false;
  }
}

export function addCartItem(productId: string): boolean {
  if (!knownProductIds.has(productId)) return false;

  const items = readCartItems();
  const existing = items.find((item) => item.productId === productId);
  const updated = existing
    ? items.map((item) => item.productId === productId
      ? { ...item, quantity: Math.min(maximumQuantity, item.quantity + 1) }
      : item)
    : [...items, { productId, quantity: 1 }];

  return writeCartItems(updated);
}

export function updateCartItemQuantity(productId: string, quantity: number): boolean {
  if (!Number.isFinite(quantity) || !Number.isInteger(quantity)) return false;

  const items = readCartItems();
  if (!items.some((item) => item.productId === productId)) return false;

  const safeQuantity = Math.max(1, Math.min(maximumQuantity, quantity));
  return writeCartItems(items.map((item) => item.productId === productId ? { ...item, quantity: safeQuantity } : item));
}

export function removeCartItem(productId: string): boolean {
  const items = readCartItems();
  if (!items.some((item) => item.productId === productId)) return false;

  return writeCartItems(items.filter((item) => item.productId !== productId));
}
