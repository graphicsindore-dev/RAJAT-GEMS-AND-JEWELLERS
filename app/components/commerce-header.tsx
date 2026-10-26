"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart/use-cart";
import styles from "./commerce-header.module.css";

type CommerceHeaderProps = {
  currentPage?: "cart" | "checkout";
};

export default function CommerceHeader({ currentPage }: CommerceHeaderProps) {
  const { itemCount } = useCart();

  return (
    <>
      <div className={styles.announcement}>
        <span>CRAFTING TIMELESS ELEGANCE</span>
        <span>PRICES CONFIRMED BY OUR JEWELLERY TEAM</span>
      </div>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Rajat Gems and Jewelleries home">
          <Image src="/images/rajat-logo.svg" alt="Rajat Gems and Jewelleries" width={600} height={120} priority />
        </Link>
        <nav className={styles.navigation} aria-label="Commerce navigation">
          <Link href="/">Home</Link>
          <Link href="/jewellery">Jewellery</Link>
          <Link href="/cart" aria-current={currentPage === "cart" ? "page" : undefined}>
            Enquiry bag <span className={styles.bagCount}>{itemCount}</span>
          </Link>
        </nav>
      </header>
    </>
  );
}
