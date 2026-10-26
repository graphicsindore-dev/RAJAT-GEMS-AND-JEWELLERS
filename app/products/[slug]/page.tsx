import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { catalogueDataStatus, demoProducts, getCategoryName } from "@/lib/catalogue/products";
import AddToCartButton from "./add-to-cart-button";
import styles from "./product.module.css";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return demoProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = demoProducts.find((item) => item.slug === slug);

  if (!product) {
    return { title: "Piece not found | Rajat Gems and Jewelleries" };
  }

  return {
    title: `${product.name} | Rajat Gems and Jewelleries`,
    description: product.isDemo
      ? `Illustrative demo catalogue entry for ${product.name}. Price on request.`
      : product.description ?? `${product.name}. Price on request.`,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = demoProducts.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const categoryName = getCategoryName(product.category);
  const relatedProducts = demoProducts
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, 3);

  return (
    <main className={styles.page}>
      <div className={styles.announcement}>
        <span>CRAFTING TIMELESS ELEGANCE</span>
        <span>{catalogueDataStatus === "demo" ? "DEMO CATALOGUE · ILLUSTRATIVE SAMPLES" : catalogueDataStatus === "mixed" ? "CLIENT CATALOGUE · DEMO SAMPLES MARKED" : "RAJAT GEMS AND JEWELLERIES"}</span>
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
        <nav className={styles.navigation} aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/jewellery" aria-current="page">Jewellery</Link>
          <Link href="/#story">Our story</Link>
        </nav>
      </header>

      <div className={styles.content}>
        <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <ChevronRight size={13} aria-hidden="true" />
          <Link href="/jewellery">Jewellery</Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span aria-current="page">{product.name}</span>
        </nav>

        <section className={styles.productLayout} aria-labelledby="product-title">
          <div className={styles.visualColumn}>
            <div className={styles.imageFrame}>
              <div
                className={styles.productImage}
                role="img"
                aria-label={`${product.name}${product.isDemo ? " demo sample" : ""} product image`}
                style={{ backgroundImage: `url("${product.image}")` }}
              />
              {product.isDemo && <span className={styles.imageBadge}>Demo sample</span>}
            </div>
            <p className={styles.imageCaption}>{product.isDemo ? "Illustrative catalogue image" : "Product image"}</p>
          </div>

          <div className={styles.productInfo}>
            <p className={styles.eyebrow}><span aria-hidden="true" /> RAJAT GEMS AND JEWELLERIES</p>
            <h1 id="product-title">{product.name}</h1>
            <Link className={styles.categoryLink} href={`/jewellery?category=${product.category}`}>
              {categoryName}<ArrowUpRight size={13} aria-hidden="true" />
            </Link>

            <p className={styles.price}>Price on request</p>

            <AddToCartButton productId={product.slug} productName={product.name} />

            <section className={styles.detailsNote} aria-labelledby="details-heading">
              <h2 id="details-heading">Make a jewellery enquiry</h2>
              <p>
                Add this piece to your enquiry bag, then review your selection to prepare a WhatsApp message for our jewellery team. You can review and send it yourself in WhatsApp.
              </p>
            </section>

            <Link className={styles.backLink} href="/jewellery">
              <ArrowRight size={14} aria-hidden="true" /> Back to Jewellery
            </Link>
          </div>
        </section>

        {relatedProducts.length > 0 && (
          <section className={styles.relatedSection} aria-labelledby="related-heading">
            <div className={styles.relatedHeading}>
              <div>
                <p className={styles.eyebrow}>MORE TO EXPLORE</p>
                <h2 id="related-heading">Related pieces</h2>
              </div>
              <Link className={styles.allPiecesLink} href={`/jewellery?category=${product.category}`}>
                View {categoryName.toLowerCase()} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>

            <ul className={styles.relatedGrid}>
              {relatedProducts.map((relatedProduct) => (
                <li className={styles.relatedCard} key={relatedProduct.slug}>
                  <Link className={styles.relatedLink} href={`/products/${relatedProduct.slug}`}>
                    <div className={styles.relatedImageFrame}>
                      <div
                        className={styles.relatedImage}
                        role="img"
                        aria-label={`${relatedProduct.name}${relatedProduct.isDemo ? " demo sample" : ""} product image`}
                        style={{ backgroundImage: `url("${relatedProduct.image}")` }}
                      />
                      {relatedProduct.isDemo && <span className={styles.imageBadge}>Demo sample</span>}
                      <span className={styles.relatedArrow} aria-hidden="true"><ArrowUpRight size={16} /></span>
                    </div>
                    <div className={styles.relatedInfo}>
                      <span>{getCategoryName(relatedProduct.category)}</span>
                      <h3>{relatedProduct.name}</h3>
                      <p>Price on request</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Link href="/" className={styles.footerBrand}>Rajat Gems <span>&</span> Jewelleries</Link>
          <p>Crafting timeless elegance</p>
          <Link className={styles.footerLink} href="/jewellery">Back to Jewellery <ArrowRight size={14} aria-hidden="true" /></Link>
        </div>
      </footer>
    </main>
  );
}
