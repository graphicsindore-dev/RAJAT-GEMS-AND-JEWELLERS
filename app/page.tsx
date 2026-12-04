import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import SiteHeader from "@/app/components/site-header";
import SampleImage from "@/app/components/sample-image";
import HomepageHero from "./homepage-hero";
import {
  catalogueDataStatus,
  demoProducts,
  getCategoryName,
  jewelleryCategories,
} from "@/lib/catalogue/products";
import styles from "./home.module.css";

const productCategories = [
  { name: "Necklaces", slug: "necklaces", image: jewelleryCategories[0].image },
  { name: "Earrings", slug: "earrings", image: jewelleryCategories[1].image },
  { name: "Rings", slug: "rings", image: jewelleryCategories[2].image },
  { name: "Bangles", slug: "bangles", image: jewelleryCategories[3].image },
];

const browseLinks = [
  { name: "Gold", href: "/jewellery?mainCategory=gold" },
  { name: "Fine Silver", href: "/jewellery?mainCategory=silver" },
  { name: "Gifting", href: "/jewellery?mainCategory=silver&subcategory=gifting-articles" },
  { name: "Diamond", href: "/jewellery?mainCategory=diamond" },
  { name: "Platinum", href: "/jewellery?q=platinum" },
  { name: "Wedding Collection", href: "/jewellery?q=wedding" },
];

const showrooms = [
  { number: "01", address: "G 35, City Centre, 570 M.G. Road, Indore", map: "https://goo.gl/maps/qKshwjK4ATyezPdg8" },
  { number: "02", address: "68, Bada Sarafa, Indore", map: "https://goo.gl/maps/dxFfU9cAsceKSYot7" },
  { number: "03" },
];

const sampleProducts = demoProducts.slice(0, 4).map((product) => ({
  ...product,
  categoryName: getCategoryName(product.category),
}));

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <HomepageHero />

      <section className={styles.section + " " + styles.categorySection} id="collection" aria-labelledby="category-title">
        <div className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>EXPLORE THE CATALOGUE</p><h2 id="category-title">Shop by <i>category.</i></h2></div>
          <Link href="/jewellery" className={styles.textLink}>View all jewellery <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
        <p className={styles.sectionNote}>
          {catalogueDataStatus === "demo"
            ? "Illustrative sample images. No products shown are confirmed Rajat inventory."
            : "Sample listings are marked; other entries come from the client catalogue."}
        </p>
        <div className={styles.categoryGrid}>
          {productCategories.map((item, index) => (
            <Link href={"/jewellery?category=" + item.slug} className={styles.categoryCard} key={item.slug}>
              <div className={styles.categoryImage}>
                <SampleImage src={item.image} alt={item.name + ", illustrative sample image"} />
                <span className={styles.imageBadge}>Sample image</span>
                <span className={styles.roundArrow} aria-hidden="true"><ArrowRight size={18} /></span>
              </div>
              <div className={styles.categoryMeta}><h3>{item.name}</h3><span aria-hidden="true">0{index + 1}</span></div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.section + " " + styles.collectionsSection} aria-labelledby="collections-title">
        <p className={styles.eyebrow}>BROWSE COLLECTIONS</p>
        <h2 id="collections-title">Find your <i>category.</i></h2>
        <nav className={styles.collectionLinks} aria-label="Browse jewellery collections">
          {browseLinks.map((item) => <Link href={item.href} key={item.name}>{item.name}<ArrowRight size={14} aria-hidden="true" /></Link>)}
        </nav>
      </section>

      <section className={styles.section + " " + styles.productsSection} aria-labelledby="sample-products-title">
        <div className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>DESIGN PREVIEW</p><h2 id="sample-products-title">Sample <i>pieces.</i></h2></div>
          <Link href="/jewellery" className={styles.textLink}>Open jewellery catalogue <ArrowRight size={15} aria-hidden="true" /></Link>
        </div>
        <div className={styles.productGrid}>
          {sampleProducts.map((item) => (
            <article className={styles.productCard} key={item.slug}>
              <Link href={"/products/" + item.slug} className={styles.productLink} aria-label={item.name + ", demo sample. View details"}>
                <div className={styles.productImage}>
                  <SampleImage src={item.image} alt={item.name + ", illustrative demo sample image"} />
                  <span className={styles.productTag}>DEMO SAMPLE</span>
                </div>
                <div className={styles.productInfo}>
                  <div><h3>{item.name}</h3><p>{item.categoryName}</p></div>
                  <span className={styles.productPrice}>Sample listing</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
        <p className={styles.catalogueNote}>Product names and photos are illustrative only, not confirmed Rajat inventory.</p>
      </section>

      <section className={styles.storySection + " " + styles.section} id="story" aria-labelledby="story-title">
        <div className={styles.storyMark} aria-hidden="true">R</div>
        <div className={styles.storyCopy}>
          <p className={styles.eyebrow}>ABOUT THE BRAND</p>
          <h2 id="story-title">Our <i>story.</i></h2>
          <p className={styles.pendingNote}>Brand history and story details pending client confirmation.</p>
        </div>
      </section>

      <section className={styles.qualitySection + " " + styles.section} aria-labelledby="quality-title">
        <div><p className={styles.eyebrow}>PRODUCT INFORMATION</p><h2 id="quality-title">Details, <i>clearly stated.</i></h2></div>
        <p>Purity, gemstone, weight, size and hallmark details are shown only after the client confirms them for each product.</p>
      </section>

      <section className={styles.visitSection + " " + styles.section} id="visit" aria-labelledby="visit-title">
        <div className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>MAKE A VISIT</p><h2 id="visit-title">Visit Our <i>Showroom.</i></h2></div>
          <p className={styles.visitIntro}>Shop names and complete location details are pending client confirmation.</p>
        </div>
        <div className={styles.showroomGrid}>
          {showrooms.map((shop) => (
            <article className={styles.showroomCard} key={shop.number}>
              <p className={styles.locationNumber}>SHOP {shop.number}</p>
              <h3>Shop name pending</h3>
              <dl>
                <div><dt>Address</dt><dd>{shop.address ? <>{shop.address}<span className={styles.pendingInline}>Pending client confirmation.</span></> : "Full address pending client confirmation."}</dd></div>
                <div><dt>Google Maps</dt><dd>{shop.map
                  ? <a href={shop.map} target="_blank" rel="noopener noreferrer">Open existing map link; destination needs verification <ExternalLink size={13} aria-hidden="true" /></a>
                  : "Map link pending client confirmation."}</dd></div>
              </dl>
            </article>
          ))}
        </div>
        <p className={styles.contactLine}>For catalogue enquiries, <a href="https://wa.me/919926357777" target="_blank" rel="noopener noreferrer">message the Rajat team on WhatsApp <ExternalLink size={13} aria-hidden="true" /></a>.</p>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <div className={styles.footerBrand}><img src="/images/rajat-logo.svg" alt="Rajat Gems and Jewelleries" /></div>
          <div><h4>EXPLORE</h4><Link href="/jewellery">Jewellery catalogue</Link><a href="#story">Our Story</a><a href="#visit">Visit Our Showroom</a></div>
          <div><h4>CONTACT</h4><a href="https://wa.me/919926357777" target="_blank" rel="noopener noreferrer">WhatsApp: +91 9926357777</a><a href="mailto:rajatgroup@gmail.com">rajatgroup@gmail.com</a></div>
        </div>
        <div className={styles.footerBottom}><span>Rajat Gems and Jewelleries</span><span>PRODUCT SAMPLES ARE FOR DESIGN PREVIEW ONLY.</span></div>
      </footer>
    </main>
  );
}
