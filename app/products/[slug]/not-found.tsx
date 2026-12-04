import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteNavigation from "@/app/components/site-navigation";
import styles from "./product.module.css";

export default function ProductNotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.announcement}>
        <span>CRAFTING TIMELESS ELEGANCE</span>
        <span>RAJAT GEMS AND JEWELLERIES</span>
      </div>

      <header className={styles.header}>
        <Link className={styles.brand} href="/" aria-label="Rajat Gems and Jewelleries home">
          <Image
            className={styles.brandImage}
            src="/images/rajat-logo.svg"
            alt="Rajat Gems and Jewelleries"
            width={600}
            height={120}
            priority
          />
        </Link>
        <SiteNavigation />
      </header>

      <section className={styles.notFound}>
        <p className={styles.eyebrow}><span aria-hidden="true" /> CATALOGUE NOTE</p>
        <h1>This piece isn’t in the catalogue.</h1>
        <p>There is no demo product with that address. Browse the jewellery catalogue to find a listed piece.</p>
        <Link className={styles.enquiryButton} href="/jewellery">
          Back to Jewellery <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
