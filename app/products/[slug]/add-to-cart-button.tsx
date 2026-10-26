"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart/use-cart";
import styles from "./product.module.css";

type AddToCartButtonProps = {
  productId: string;
  productName: string;
};

export default function AddToCartButton({ productId, productName }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [message, setMessage] = useState("");
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    const saved = addItem(productId);
    setAdded(saved);
    setMessage(saved
      ? `${productName} added to your enquiry bag.`
      : "Your bag could not be saved in this browser. Please try again.");
  };

  return (
    <div className={styles.cartActions}>
      <button className={styles.addToBagButton} type="button" onClick={handleAdd}>
        <span><ShoppingBag size={15} aria-hidden="true" /> Add to enquiry bag</span>
        <ArrowRight size={15} aria-hidden="true" />
      </button>
      {message && <p className={styles.cartStatus} role="status" aria-live="polite">{message}</p>}
      {added && <Link className={styles.viewBagLink} href="/cart">View bag <ArrowRight size={13} aria-hidden="true" /></Link>}
    </div>
  );
}
