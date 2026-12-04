"use client";

import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  ExternalLink,
  ShoppingBag,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import SiteNavigation from "@/app/components/site-navigation";
import { useCart } from "@/lib/cart/use-cart";
import {
  catalogueDataStatus,
  demoProducts,
  getCategoryName,
  jewelleryCategories,
} from "@/lib/catalogue/products";
import styles from "./home.module.css";

const featuredProducts = demoProducts.slice(0, 4).map((product) => ({
  ...product,
  type: getCategoryName(product.category),
}));

const showroomLocations = [
  {
    number: "01",
    listedAddress: "G 35, City Centre, 570 M G Road, Indore",
    mapUrl: "https://goo.gl/maps/qKshwjK4ATyezPdg8",
  },
  {
    number: "02",
    listedAddress: "68, Bada Sarafa, Indore",
    mapUrl: "https://goo.gl/maps/dxFfU9cAsceKSYot7",
  },
  { number: "03" },
];

export default function HomePage() {
  const { itemCount } = useCart();
  const reduceMotion = useReducedMotion();

  return (
    <main>
      <div className={styles.announcement}>
        <span>CATALOGUE PREVIEW | SAMPLE PRODUCTS &amp; IMAGERY</span>
      </div>

      <header className={styles.siteHeader}>
        <Link className={styles.brand} href="/" aria-label="Rajat Gems and Jewelleries home">
          <img src="/images/rajat-logo.svg" alt="Rajat Gems and Jewelleries" />
        </Link>
        <SiteNavigation />

        <div className={styles.headerActions}>
          <Link className={`${styles.iconButton} ${styles.bagButton}`} href="/cart" aria-label={`Enquiry bag, ${itemCount} items`}>
            <ShoppingBag aria-hidden="true" />
            <span>{itemCount}</span>
          </Link>
        </div>
      </header>

      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroImage} role="img" aria-label="Illustrative jewellery sample image" />
        <div className={styles.heroShade} />
        <motion.div
          className={styles.heroContent}
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.7 }}
        >
          <p className={`${styles.eyebrow} ${styles.lightEyebrow}`}><span aria-hidden="true" /> THE COLLECTION</p>
          <h1 id="hero-title">Jewellery for<br /><i>every moment.</i></h1>
          <p className={styles.heroCopy}>Explore the catalogue by jewellery category.</p>
          <div className={styles.heroCtas}>
            <a href="#collection" className={`${styles.button} ${styles.buttonGold}`}>Browse the collection <ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </motion.div>
        <span className={styles.imageNote}>Illustrative sample image</span>
      </section>

      <section className={`${styles.section} ${styles.collectionSection}`} id="collection" aria-labelledby="collection-title">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>RAJAT GEMS AND JEWELLERIES</p>
            <h2 id="collection-title">Explore the <i>collection.</i></h2>
          </div>
          <Link href="/jewellery" className={styles.textLink}>Open jewellery catalogue <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
        <p className={styles.collectionNote}>
          {catalogueDataStatus === "demo"
            ? "This design preview uses illustrative sample products and imagery, not current Rajat inventory."
            : catalogueDataStatus === "mixed"
              ? 'Products marked "Demo sample" and their images are illustrative; other listings use client catalogue details.'
              : "Explore the client catalogue by jewellery category."}
        </p>

        <div className={styles.categoryGrid}>
          {jewelleryCategories.map((item, index) => (
            <Link href={`/jewellery?category=${item.slug}`} className={styles.categoryCard} key={item.slug}>
              <div className={styles.categoryImage}>
                <img src={item.image} alt={`${item.name}, illustrative sample image`} loading="lazy" />
                <span className={styles.imageBadge}>Sample image</span>
                <span className={styles.roundArrow} aria-hidden="true"><ArrowDownRight size={18} /></span>
              </div>
              <div className={styles.categoryMeta}>
                <div><h3>{item.name}</h3></div>
                <span aria-hidden="true">0{index + 1}</span>
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.featuredSection} id="featured">
          <div className={styles.sectionHeading}>
            <div><p className={styles.eyebrow}>ILLUSTRATIVE SELECTION</p><h2>Sample <i>pieces.</i></h2></div>
            <Link href="/jewellery" className={styles.textLink}>View catalogue <ArrowRight size={15} aria-hidden="true" /></Link>
          </div>
          <div className={styles.productGrid}>
            {featuredProducts.map((item) => (
              <article className={styles.productCard} key={item.slug}>
                <Link href={`/products/${item.slug}`} className={styles.productLink} aria-label={`${item.name}${item.isDemo ? ", demo sample" : ""}. View details`}>
                  <div className={styles.productImage}>
                    <img src={item.image} alt={item.isDemo ? `${item.name}, illustrative demo sample image` : item.name} loading="lazy" />
                    {item.isDemo && <span className={styles.productTag}>DEMO SAMPLE</span>}
                  </div>
                  <div className={styles.productInfo}>
                    <div><h3>{item.name}</h3><p>{item.type}</p></div>
                    <span className={styles.productPrice}>{item.isDemo ? "Sample listing" : "Price on request"}</span>
                  </div>
                </Link>
              </article>
            ))}
          </div>
          <p className={styles.catalogueNote}>
            {catalogueDataStatus === "demo"
              ? "Every piece shown here is a design sample, not confirmed Rajat inventory. Product names, details and images require client confirmation."
              : catalogueDataStatus === "mixed"
                ? 'Entries marked "Demo sample" are illustrative only; other product details come from the client catalogue.'
                : "Product details are from the client-approved catalogue."}
          </p>
        </div>
      </section>

      <section className={`${styles.storySection} ${styles.section}`} id="story" aria-labelledby="story-title">
        <div className={styles.storyMark} aria-hidden="true">R</div>
        <div className={styles.storyCopy}>
          <p className={styles.eyebrow}>ABOUT THE BRAND</p>
          <h2 id="story-title">Our <i>story.</i></h2>
          <p className={styles.pendingNote}>Brand story pending client confirmation.</p>
        </div>
      </section>

      <section className={`${styles.visitSection} ${styles.section}`} id="visit" aria-labelledby="visit-title">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.eyebrow}>MAKE A VISIT</p>
            <h2 id="visit-title">Visit Our <i>Showroom.</i></h2>
          </div>
          <p className={styles.visitIntro}>Shop names, full addresses and map destinations need client confirmation.</p>
        </div>

        <div className={styles.showroomGrid}>
          {showroomLocations.map((location) => (
            <article className={styles.showroomCard} key={location.number}>
              <p className={styles.locationNumber}>SHOP {location.number}</p>
              <h3>Shop {location.number}</h3>
              <dl>
                <div>
                  <dt>Shop name</dt>
                  <dd>Pending client confirmation.</dd>
                </div>
                <div>
                  <dt>Full address</dt>
                  <dd>
                    Pending client confirmation.
                    {location.listedAddress && <p className={styles.existingReference}>Existing project listing, unverified: {location.listedAddress}</p>}
                  </dd>
                </div>
                <div>
                  <dt>Google Maps</dt>
                  <dd>
                    {location.mapUrl
                      ? <a href={location.mapUrl} target="_blank" rel="noopener noreferrer">Existing link - destination needs verification <ExternalLink size={13} aria-hidden="true" /></a>
                      : "Pending client confirmation."}
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
        <p className={styles.contactLine}>
          For catalogue enquiries, <a href="https://wa.me/919926357777" target="_blank" rel="noopener noreferrer">message the Rajat team on WhatsApp <ExternalLink size={13} aria-hidden="true" /></a>.
        </p>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}>
            <img src="/images/rajat-logo.svg" alt="Rajat Gems and Jewelleries" />
          </div>
          <div>
            <h4>EXPLORE</h4>
            <Link href="/jewellery">Jewellery catalogue</Link>
            <a href="#story">Our Story</a>
            <a href="#visit">Visit Our Showroom</a>
          </div>
          <div>
            <h4>CONTACT</h4>
            <a href="https://wa.me/919926357777" target="_blank" rel="noopener noreferrer">WhatsApp: +91 9926357777</a>
            <a href="mailto:rajatgroup@gmail.com">rajatgroup@gmail.com</a>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <span>Rajat Gems and Jewelleries</span>
          <span>PRODUCT SAMPLES ARE FOR DESIGN PREVIEW ONLY.</span>
        </div>
      </footer>
    </main>
  );
}
