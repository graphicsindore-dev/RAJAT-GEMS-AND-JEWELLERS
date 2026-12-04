import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import SiteNavigation from "@/app/components/site-navigation";
import { catalogueDataStatus, demoProducts, getCategoryName, jewelleryCategories } from "@/lib/catalogue/products";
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
      ? `Illustrative demo catalogue entry for ${product.name}. Not confirmed Rajat inventory.`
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
  const categorySampleImages = product.isDemo
    ? jewelleryCategories
      .filter((category) => category.slug !== product.category && category.image !== product.image)
      .slice(0, 3)
    : [];
  const additionalProductImages = product.isDemo ? [] : product.images?.slice(1) ?? [];
  const productDetails = [
    { label: "Category", value: product.isDemo ? `${categoryName} (sample)` : categoryName },
    { label: "Weight", value: product.weight || "Awaiting client confirmation" },
    { label: "Size", value: product.size || "Awaiting client confirmation" },
    { label: "Hallmarking details", value: product.hallmarkingDetails || "Awaiting client confirmation" },
  ];
  if (product.material) productDetails.push({ label: "Material", value: product.material });
  if (product.purity) productDetails.push({ label: "Purity", value: product.purity });
  if (product.stoneDetails) productDetails.push({ label: "Stone details", value: product.stoneDetails });
  const relatedProducts = demoProducts
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, 3);

  return (
    <main className={styles.page}>
      <div className={styles.announcement}>
        <span>{product.isDemo ? "CATALOGUE PREVIEW | DEMO SAMPLE" : "RAJAT GEMS AND JEWELLERIES"}</span>
        <span>{catalogueDataStatus === "demo" ? "SAMPLE IMAGES AND DETAILS" : catalogueDataStatus === "mixed" ? "DEMO SAMPLES CLEARLY MARKED" : "RAJAT GEMS AND JEWELLERIES"}</span>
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
              <img
                className={styles.productImage}
                src={product.image}
                alt={product.isDemo ? `${categoryName} illustrative sample image, not confirmed Rajat inventory` : product.name}
              />
              {product.isDemo && <span className={styles.imageBadge}>Demo sample</span>}
            </div>
            <p className={styles.imageCaption}>{product.isDemo ? "Illustrative sample image; not confirmed Rajat inventory." : "Product image"}</p>

            {categorySampleImages.length > 0 && (
              <section className={styles.sampleGallery} aria-labelledby="sample-gallery-title">
                <h2 id="sample-gallery-title">More sample imagery</h2>
                <p>Category examples only; these are not alternate views of this piece.</p>
                <ul className={styles.sampleGalleryGrid}>
                  {categorySampleImages.map((sample) => (
                    <li key={sample.slug}>
                      <figure>
                        <div className={styles.sampleGalleryFrame}>
                          <img src={sample.image} alt={`Illustrative ${sample.name.toLowerCase()} category image, not a view of ${product.name}`} loading="lazy" />
                          <span>Category sample</span>
                        </div>
                        <figcaption>{sample.name}</figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {additionalProductImages.length > 0 && (
              <section className={styles.sampleGallery} aria-labelledby="more-views-title">
                <h2 id="more-views-title">More views</h2>
                <ul className={styles.sampleGalleryGrid}>
                  {additionalProductImages.map((image, index) => (
                    <li key={image}>
                      <figure>
                        <div className={styles.sampleGalleryFrame}>
                          <img src={image} alt={`Additional view ${index + 2} of ${product.name}`} loading="lazy" />
                        </div>
                        <figcaption>Product image {index + 2}</figcaption>
                      </figure>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <div className={styles.productInfo}>
            <p className={styles.eyebrow}><span aria-hidden="true" /> {product.isDemo ? "ILLUSTRATIVE CATALOGUE SAMPLE" : "RAJAT GEMS AND JEWELLERIES"}</p>
            <h1 id="product-title">{product.name}</h1>
            {product.isDemo && <p className={styles.sampleNotice}>Sample design only; not confirmed Rajat inventory.</p>}

            <section className={styles.productDetails} aria-labelledby="product-details-title">
              <h2 id="product-details-title">Product details</h2>
              <dl className={styles.specificationGrid}>
                {productDetails.map((detail) => (
                  <div key={detail.label}>
                    <dt>{detail.label}</dt>
                    <dd>
                      {detail.label === "Category"
                        ? <Link className={styles.categoryLink} href={`/jewellery?category=${product.category}`}>{detail.value}<ArrowUpRight size={13} aria-hidden="true" /></Link>
                        : detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
              {product.isDemo && <p className={styles.specificationNote}>Weight, size and hallmarking details are pending client confirmation.</p>}
            </section>

            <p className={styles.price}>{product.isDemo ? "Sample listing | price not supplied" : "Price on request"}</p>

            <AddToCartButton productId={product.slug} productName={product.name} />

            <section className={styles.detailsNote} aria-labelledby="details-heading">
              <h2 id="details-heading">Enquire about this piece</h2>
              <p>Add it to your enquiry bag, then continue to WhatsApp.</p>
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
                <p className={styles.eyebrow}>{catalogueDataStatus === "demo" ? "ILLUSTRATIVE SAMPLES" : "MORE TO EXPLORE"}</p>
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
                      <p>{relatedProduct.isDemo ? "Sample listing" : "Price on request"}</p>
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
          <Link className={styles.footerLink} href="/jewellery">Back to Jewellery <ArrowRight size={14} aria-hidden="true" /></Link>
        </div>
      </footer>
    </main>
  );
}
