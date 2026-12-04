import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteHeader from "@/app/components/site-header";
import styles from "./product.module.css";

export default function ProductNotFound() {
  return (
    <main className={styles.page}>
      <SiteHeader showAnnouncement={false} />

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
