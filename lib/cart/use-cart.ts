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

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const syncCart = () => {
      setItems(readCartItems());
      setIsReady(true);
    };

    syncCart();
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
