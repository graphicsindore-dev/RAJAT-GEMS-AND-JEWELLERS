"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import CommerceHeader from "@/app/components/commerce-header";
import { demoProducts } from "@/lib/catalogue/products";
import { useCart } from "@/lib/cart/use-cart";
import { buildWhatsAppEnquiryUrl } from "@/lib/cart/whatsapp";
import styles from "./checkout.module.css";

const productsById = new Map(demoProducts.map((product) => [product.slug, product]));

export default function CheckoutView() {
  const { items, isReady, itemCount } = useCart();
  const cartLines = items.flatMap((item) => {
    const product = productsById.get(item.productId);
    return product ? [{ item, product }] : [];
  });
  const whatsappUrl = cartLines.length > 0
    ? buildWhatsAppEnquiryUrl(cartLines.map(({ item, product }) => ({
      productId: item.productId,
      productName: product.name,
      quantity: item.quantity,
    })))
    : undefined;

  return (
    <main className={styles.page}>
      <CommerceHeader currentPage="checkout" />
      <div className={styles.container}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span>
          <Link href="/cart">Enquiry bag</Link><span aria-hidden="true">/</span>
          <span aria-current="page">Enquiry checkout</span>
        </nav>

        <header className={styles.heading}>
          <p className={styles.eyebrow}>A PERSONAL ENQUIRY</p>
          <h1>Review your enquiry</h1>
          <p>Check the jewellery pieces and quantities, then prepare your message for our team.</p>
        </header>

        {!isReady ? (
          <p className={styles.loading} role="status">Loading your enquiry…</p>
        ) : cartLines.length === 0 ? (
          <section className={styles.emptyState} aria-labelledby="empty-title">
            <p className={styles.eyebrow}>NOTHING TO REVIEW YET</p>
            <h2 id="empty-title">Your enquiry bag is empty</h2>
            <p>Add a piece from the catalogue before preparing an enquiry.</p>
            <Link className={styles.primaryLink} href="/jewellery">Explore jewellery <ArrowRight size={15} aria-hidden="true" /></Link>
          </section>
        ) : (
          <div className={styles.checkoutLayout}>
            <section className={styles.enquiryPanel} aria-labelledby="whatsapp-title">
              <p className={styles.eyebrow}>READY WHEN YOU ARE</p>
              <h2 id="whatsapp-title">Continue in WhatsApp</h2>
              <p className={styles.panelCopy}>
                We’ll prepare a message with your selected pieces, quantities, and product IDs for Rajat Gems &amp; Jewelleries.
              </p>
              <a
                className={styles.sendLink}
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-describedby="whatsapp-instructions"
              >
                Send Enquiry on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <p className={styles.whatsappInstructions} id="whatsapp-instructions">
                WhatsApp will open with your message ready. Please review it and press Send in WhatsApp. The website cannot confirm whether it was sent.
              </p>
            </section>

            <aside className={styles.summary} aria-labelledby="summary-title">
              <p className={styles.eyebrow}>YOUR SELECTION</p>
              <h2 id="summary-title">Enquiry summary</h2>
              <ul className={styles.summaryList}>
                {cartLines.map(({ item, product }) => (
                  <li className={styles.summaryItem} key={product.slug}>
                    <img src={product.image} alt="" />
                    <div>
                      <h3>{product.name}</h3>
                      <p>Quantity: {item.quantity}</p>
                      <p>Product ID: {item.productId}</p>
                      <p>Price on request</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className={styles.summaryTotal}>
                <span>Selected pieces</span><span>{itemCount}</span>
              </div>
              <p className={styles.priceNote}>No total is shown because prices are on request. The jewellery team can confirm details and pricing.</p>
              <Link className={styles.backLink} href="/cart">Edit your enquiry bag</Link>
            </aside>
          </div>
        )}
      </div>
      <footer className={styles.footer}>
        <Link href="/">Rajat Gems <span>&amp;</span> Jewelleries</Link>
        <p>Enquiry preview · no payment is collected</p>
      </footer>
    </main>
  );
}
