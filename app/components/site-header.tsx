"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart/use-cart";
import { catalogueDataStatus } from "@/lib/catalogue/products";
import SiteNavigation from "./site-navigation";
import styles from "./site-header.module.css";

type SiteHeaderProps = {
  currentPage?: "cart" | "checkout";
  showAnnouncement?: boolean;
};

export default function SiteHeader({ currentPage, showAnnouncement = true }: SiteHeaderProps) {
  const { itemCount } = useCart();

  return (
    <>
      {showAnnouncement && (
        <div className={styles.announcement}>
          <span>CATALOGUE PREVIEW</span>
          <span>
            {catalogueDataStatus === "demo"
              ? "SAMPLE PRODUCTS AND IMAGERY"
              : catalogueDataStatus === "mixed"
                ? "DEMO SAMPLES CLEARLY MARKED"
                : "RAJAT GEMS AND JEWELLERIES"}
          </span>
        </div>
      )}
      <header className={styles.header}>
        <div className={styles.topRow}>
          <Link className={styles.brand} href="/" aria-label="Rajat Gems and Jewelleries home">
            <Image
              src="/images/rajat-logo.svg"
              alt="Rajat Gems and Jewelleries"
              width={600}
              height={120}
              priority
            />
          </Link>

          <form className={styles.search} action="/jewellery" role="search">
            <label className={styles.searchLabel} htmlFor="site-catalogue-search">Search the catalogue</label>
            <Search size={17} aria-hidden="true" />
            <input id="site-catalogue-search" type="search" name="q" placeholder="Search jewellery" />
          </form>

          <Link
            className={styles.bag}
            href="/cart"
            aria-label={"Enquiry bag, " + itemCount + (itemCount === 1 ? " item" : " items")}
            aria-current={currentPage === "cart" ? "page" : undefined}
          >
            <ShoppingBag size={19} aria-hidden="true" />
            <span className={styles.bagLabel}>Enquiry bag</span>
            <span className={styles.bagCount}>{itemCount}</span>
          </Link>
        </div>
        <div className={styles.navigationRow}>
          <SiteNavigation />
        </div>
      </header>
    </>
  );
}
