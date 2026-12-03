"use client";

import { useCallback, useEffect, useState } from "react";
import {
  addCartItem,
  cartChangedEvent,
  readCartItems,
  removeCartItem,
  updateCartItemQuantity,
  type CartItem,
} from "./storage";

// Hook used by the header, cart page and checkout page.
// Items are read inside useEffect (not during render) so the server HTML and
// the first client render match. isReady tells the page it can stop showing "Loading".
export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const syncCart = () => {
      setItems(readCartItems());
      setIsReady(true);
    };

    syncCart();
    // same-tab changes (our event) and changes from another browser tab ("storage")
    window.addEventListener(cartChangedEvent, syncCart);
    window.addEventListener("storage", syncCart);

    return () => {
      window.removeEventListener(cartChangedEvent, syncCart);
      window.removeEventListener("storage", syncCart);
    };
  }, []);

  const addItem = useCallback((productId: string) => addCartItem(productId), []);
  const updateQuantity = useCallback((productId: string, quantity: number) => updateCartItemQuantity(productId, quantity), []);
  const removeItem = useCallback((productId: string) => removeCartItem(productId), []);
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return { items, isReady, itemCount, addItem, updateQuantity, removeItem };
}
