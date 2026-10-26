"use client";

import Link from "next/link";
import { ArrowRight, Minus, Plus, Trash2 } from "lucide-react";
import { demoProducts, getCategoryName } from "@/lib/catalogue/products";
import { useCart } from "@/lib/cart/use-cart";
import CommerceHeader from "@/app/components/commerce-header";
import styles from "./cart.module.css";

const productsById = new Map(demoProducts.map((product) => [product.slug, product]));

export default function CartView() {
  const { items, isReady, itemCount, updateQuantity, removeItem } = useCart();
  const cartLines = items.flatMap((item) => {
    const product = productsById.get(item.productId);
    return product ? [{ item, product }] : [];
  });

  return (
    <main className={styles.page}>
      <CommerceHeader currentPage="cart" />
      <div className={styles.container}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Enquiry bag</span>
        </nav>

        <header className={styles.heading}>
          <p className={styles.eyebrow}>YOUR SELECTED PIECES</p>
          <h1>Your enquiry bag</h1>
          <p>Keep the pieces you would like to ask our jewellery team about together here.</p>
        </header>

        {!isReady ? (
          <p className={styles.loading} role="status">Loading your bag…</p>
        ) : cartLines.length === 0 ? (
          <section className={styles.emptyState} aria-labelledby="empty-title">
            <div className={styles.emptyMark} aria-hidden="true">R</div>
            <p className={styles.eyebrow}>A FRESH BEGINNING</p>
            <h2 id="empty-title">Your bag is empty</h2>
            <p>Explore the catalogue and add any pieces you would like to enquire about.</p>
            <Link className={styles.primaryLink} href="/jewellery">Explore jewellery <ArrowRight size={15} aria-hidden="true" /></Link>
          </section>
        ) : (
          <div className={styles.cartLayout}>
            <section className={styles.itemsSection} aria-label="Items in your enquiry bag">
              <p className={styles.itemCount} role="status" aria-live="polite">
                {itemCount} {itemCount === 1 ? "piece" : "pieces"} selected
              </p>
              <ul className={styles.itemList}>
                {cartLines.map(({ item, product }) => (
                  <li className={styles.itemRow} key={product.slug}>
                    <Link className={styles.imageLink} href={`/products/${product.slug}`}>
                      <img src={product.image} alt={product.name} />
                    </Link>
                    <div className={styles.itemInfo}>
                      <span className={styles.category}>{getCategoryName(product.category)}</span>
                      <h2><Link href={`/products/${product.slug}`}>{product.name}</Link></h2>
                      <p>Price on request</p>
                    </div>
                    <div className={styles.quantityGroup}>
                      <label className={styles.srOnly} htmlFor={`quantity-${product.slug}`}>Quantity for {product.name}</label>
                      <div className={styles.quantityControl}>
                        <button
                          type="button"
                          aria-label={`Decrease quantity for ${product.name}`}
                          disabled={item.quantity <= 1}
                          onClick={() => updateQuantity(product.slug, item.quantity - 1)}
                        >
                          <Minus size={14} aria-hidden="true" />
                        </button>
                        <input
                          id={`quantity-${product.slug}`}
                          type="number"
                          min={1}
                          max={99}
                          value={item.quantity}
                          onChange={(event) => updateQuantity(product.slug, Number(event.target.value))}
                        />
                        <button
                          type="button"
                          aria-label={`Increase quantity for ${product.name}`}
                          disabled={item.quantity >= 99}
                          onClick={() => updateQuantity(product.slug, item.quantity + 1)}
                        >
                          <Plus size={14} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                    <button
                      className={styles.removeButton}
                      type="button"
                      aria-label={`Remove ${product.name} from your enquiry bag`}
                      onClick={() => removeItem(product.slug)}
                    >
                      <Trash2 size={16} aria-hidden="true" /><span>Remove</span>
                    </button>
                  </li>
                ))}
              </ul>
              <Link className={styles.continueLink} href="/jewellery">Continue exploring <ArrowRight size={14} aria-hidden="true" /></Link>
            </section>

            <aside className={styles.summary} aria-labelledby="summary-title">
              <p className={styles.eyebrow}>NEXT STEP</p>
              <h2 id="summary-title">Enquiry summary</h2>
              <div className={styles.summaryRow}><span>Selected pieces</span><span>{itemCount}</span></div>
              <div className={styles.summaryRow}><span>Pricing</span><strong>On request</strong></div>
              <p className={styles.summaryNote}>Final prices and product details must be confirmed by the jewellery team. No payment is taken here.</p>
              <Link className={styles.primaryLink} href="/checkout">Continue to enquiry <ArrowRight size={15} aria-hidden="true" /></Link>
            </aside>
          </div>
        )}
      </div>
      <footer className={styles.footer}>
        <Link href="/">Rajat Gems <span>&</span> Jewelleries</Link>
        <p>Crafting timeless elegance</p>
      </footer>
    </main>
  );
}
