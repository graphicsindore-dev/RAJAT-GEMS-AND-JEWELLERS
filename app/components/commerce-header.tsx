"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart/use-cart";
import { catalogueDataStatus } from "@/lib/catalogue/products";
import SiteNavigation from "./site-navigation";
import styles from "./commerce-header.module.css";

type CommerceHeaderProps = {
  currentPage?: "cart" | "checkout";
};

export default function CommerceHeader({ currentPage }: CommerceHeaderProps) {
  const { itemCount } = useCart();

  return (
    <>
      <div className={styles.announcement}>
        <span>CATALOGUE PREVIEW</span>
        <span>{catalogueDataStatus === "demo" ? "SAMPLE PRODUCTS AND DETAILS" : catalogueDataStatus === "mixed" ? "DEMO SAMPLES CLEARLY MARKED" : "RAJAT GEMS AND JEWELLERIES"}</span>
      </div>
      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Rajat Gems and Jewelleries home">
          <Image src="/images/rajat-logo.svg" alt="Rajat Gems and Jewelleries" width={600} height={120} priority />
        </Link>
        <SiteNavigation />
        <Link className={styles.enquiryLink} href="/cart" aria-label={`Enquiry bag, ${itemCount} items`} aria-current={currentPage === "cart" ? "page" : undefined}>
          <ShoppingBag size={16} aria-hidden="true" />
          <span className={styles.enquiryLabel}>Enquiry bag</span>
          <span className={styles.bagCount}>{itemCount}</span>
        </Link>
      </header>
    </>
  );
}
