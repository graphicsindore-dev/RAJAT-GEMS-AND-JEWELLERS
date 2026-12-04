import Link from "next/link";
import { ArrowRight, ExternalLink, MapPin } from "lucide-react";
import SiteHeader from "@/app/components/site-header";
import SampleImage from "@/app/components/sample-image";
import HomepageHero from "./homepage-hero";
import { jewelleryCategories } from "@/lib/catalogue/products";
import styles from "./home.module.css";

const categories = [
  { name: "Gold", href: "/jewellery?mainCategory=gold", image: "/images/hero/hero-gold-desktop-photo.jpg", alt: "Illustrative gold jewellery campaign image" },
  { name: "Diamond", href: "/jewellery?mainCategory=diamond", image: "/images/hero/hero-diamond-desktop-photo.jpg", alt: "Illustrative diamond jewellery campaign image" },
  { name: "Silver", href: "/jewellery?mainCategory=silver", image: jewelleryCategories[1].image, alt: "Illustrative silver jewellery sample image" },
  { name: "Platinum", href: "/jewellery?q=platinum", image: jewelleryCategories[2].image, alt: "Illustrative jewellery sample image for the platinum search" },
  { name: "Wedding", href: "/jewellery?q=wedding", image: "/images/hero/hero-bridal-desktop-photo.jpg", alt: "Illustrative bridal jewellery campaign image" },
  { name: "Gifting", href: "/jewellery?mainCategory=silver&subcategory=gifting-articles", image: jewelleryCategories[3].image, alt: "Illustrative jewellery gifting sample image" },
];

const featuredCampaigns = [
  {
    name: "Wedding Collection",
    linkLabel: "Explore wedding filters",
    href: "/jewellery?q=wedding",
    image: "/images/hero/hero-bridal-desktop-photo.jpg",
    alt: "Illustrative bridal jewellery campaign image",
    size: "large",
  },
  {
    name: "The Gold Edit",
    linkLabel: "Explore gold filters",
    href: "/jewellery?mainCategory=gold",
    image: "/images/hero/hero-gold-desktop-photo.jpg",
    alt: "Illustrative gold jewellery campaign image",
    size: "small",
  },
  {
    name: "The Diamond Edit",
    linkLabel: "Explore diamond filters",
    href: "/jewellery?mainCategory=diamond",
    image: "/images/hero/hero-diamond-desktop-photo.jpg",
    alt: "Illustrative diamond jewellery campaign image",
    size: "small",
  },
];

const showrooms = [
  {
    number: "01",
    name: "MG Road (South Tukoganj)",
    address: "PVCF+HJ9, Sanghi Colony, South Tukoganj, Indore, MP 452003",
    map: "https://maps.app.goo.gl/XEAfm7LoGaEv3GQL7",
  },
  {
    number: "02",
    name: "Vijay Nagar (Scheme No 74)",
    address: "AD313, Co Gandharva Guru Chauhan Marg, Scheme No. 74, Vijay Nagar, Indore, MP 452010",
    map: "https://maps.app.goo.gl/uxFuGQcG6RUNWb95A",
  },
  {
    number: "03",
    name: "Bada Sarafa",
    address: "66, Bada Sarafa, Sarafa Bazar, Indore, MP 452002",
    map: "https://maps.app.goo.gl/vEUQq6z5XfikYRK2A",
  },
];

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <HomepageHero />

      <section className={styles.categorySection} id="collection" aria-labelledby="category-title">
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.eyebrow}>THE JEWELLERY COLLECTION</p>
            <h1 id="category-title">Explore Our <i>Collections</i></h1>
          </div>
          <Link href="/jewellery" className={styles.textLink}>View all jewellery <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <p className={styles.sampleNote}>Illustrative sample photography. Products shown in the catalogue are demo samples, not confirmed Rajat inventory.</p>
        <div className={styles.categoryGrid}>
          {categories.map((category) => (
            <Link className={styles.categoryCard} href={category.href} key={category.name}>
              <div className={styles.categoryImage}>
                <SampleImage src={category.image} alt={category.alt + "; not Rajat inventory."} />
                <span className={styles.sampleTag}>Sample image</span>
                <span className={styles.categoryArrow} aria-hidden="true"><ArrowRight size={18} /></span>
              </div>
              <span className={styles.categoryName}>{category.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.featuredSection} aria-labelledby="featured-title">
        <div className={styles.sectionHeader}>
          <div>
            <p className={styles.eyebrow}>A CLOSER LOOK</p>
            <h2 id="featured-title">Featured <i>collections</i></h2>
          </div>
          <p className={styles.featuredNote}>Browse catalogue filters. Product availability is not implied.</p>
        </div>
        <div className={styles.featuredGrid}>
          {featuredCampaigns.map((campaign) => (
            <Link
              href={campaign.href}
              key={campaign.name}
              className={campaign.size === "large" ? styles.featuredLarge : styles.featuredSmall}
            >
              <SampleImage src={campaign.image} alt={campaign.alt + "; not Rajat inventory."} />
              <span className={styles.featuredSample}>Sample campaign image</span>
              <span className={styles.featuredCopy}>
                <span className={styles.featuredTitle}>{campaign.name}</span>
                <span className={styles.featuredLink}>{campaign.linkLabel}<ArrowRight size={15} aria-hidden="true" /></span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.storySection} id="story" aria-labelledby="story-title">
        <div className={styles.storyImage}>
          <SampleImage
            src="/images/hero/hero-gold-desktop-photo.jpg"
            alt="Illustrative jewellery campaign image, not a Rajat workshop or inventory photograph."
          />
          <span className={styles.sampleTag}>Illustrative sample photo</span>
        </div>
        <div className={styles.storyCopy}>
          <p className={styles.eyebrow}>OUR LEGACY</p>
          <h2 id="story-title">A Tradition of Trust &amp; Craftsmanship</h2>
          <p className={styles.pendingCopy}>Rajat’s brand history and craftsmanship story are pending confirmation. We will add the client-approved details here.</p>
          <Link className={styles.textLink} href="mailto:rajatgroup@gmail.com?subject=Rajat%20Gems%20brand%20story">
            Discover Our Story <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className={styles.hallmarkSection} id="hallmarking" aria-labelledby="hallmark-title">
        <div className={styles.hallmarkVisual} role="img" aria-label="Close-up hallmark photograph pending from the client.">
          <span>Hallmark close-up</span>
          <strong>Client photo pending</strong>
        </div>
        <div className={styles.hallmarkCopy}>
          <p className={styles.eyebrow}>A CUSTOMER GUIDE</p>
          <h2 id="hallmark-title">Understanding jewellery <i>hallmarking</i></h2>
          <p className={styles.hallmarkIntro}>General BIS hallmark information for customers. Rajat product-specific hallmark and purity details have not been confirmed.</p>
          <ul className={styles.hallmarkFacts}>
            <li><strong>BIS mark</strong><span>One of the identifiers on a hallmarked article.</span></li>
            <li><strong>Purity</strong><span>Shown as caratage and fineness.</span></li>
            <li><strong>HUID</strong><span>A six-character alphanumeric code that can be checked with Verify HUID in the BIS Care app.</span></li>
          </ul>
          <a className={styles.textLink} href="https://www.bis.gov.in/hallmarking-overview/hallmarking-faqs/hallmarking-faq/?lang=en" target="_blank" rel="noopener noreferrer">
            Know more at BIS <ExternalLink size={14} aria-hidden="true" />
          </a>
          <a className={styles.bisAppLink} href="https://www.bis.gov.in/bis-apps/?lang=en" target="_blank" rel="noopener noreferrer">
            BIS Care app information <ExternalLink size={13} aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className={styles.visitSection} id="visit" aria-labelledby="visit-title">
        <div className={styles.visitHeading}>
          <p className={styles.eyebrow}>MAKE A VISIT</p>
          <h2 id="visit-title">Experience Rajat, <i>in person.</i></h2>
          <p>Visit names, complete addresses and map destinations need confirmation from the client.</p>
        </div>
        <div className={styles.visitLayout}>
          <div className={styles.showroomPending} role="img" aria-label="Showroom interior photograph pending from the client.">
            <MapPin size={28} strokeWidth={1.3} aria-hidden="true" />
            <span>Showroom photography</span>
            <strong>Pending client asset</strong>
          </div>
          <div className={styles.showroomList}>
            {showrooms.map((shop) => (
              <article className={styles.showroom} key={shop.number}>
                <span className={styles.shopNumber}>SHOP {shop.number}</span>
                <div>
                  <h3>{shop.name}</h3>
                  <p>{shop.address}</p>
                  {shop.map ? (
                    <a href={shop.map} target="_blank" rel="noopener noreferrer">
                      Existing Google Maps link · destination unverified <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : <span className={styles.pendingMap}>Google Maps link pending client confirmation</span>}
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className={styles.contactStrip}>
          <span>Questions before your visit?</span>
          <a href="https://wa.me/919926357777" target="_blank" rel="noopener noreferrer">WhatsApp +91 9926357777 <ExternalLink size={14} aria-hidden="true" /></a>
          <a href="mailto:rajatgroup@gmail.com">rajatgroup@gmail.com</a>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerMain}>
          <div className={styles.footerBrand}>
            <Link href="/" aria-label="Rajat Gems and Jewelleries home"><img src="/images/rajat-logo.svg" alt="Rajat Gems and Jewelleries" /></Link>
            <p>Jewellery catalogue &amp; enquiries</p>
          </div>
          <div className={styles.footerColumn}>
            <h3>Explore jewellery</h3>
            <Link href="/jewellery">All jewellery</Link>
            <Link href="/jewellery?mainCategory=gold">Gold</Link>
            <Link href="/jewellery?mainCategory=silver">Fine Silver</Link>
            <Link href="/jewellery?mainCategory=diamond">Diamond</Link>
            <Link href="/jewellery?q=platinum">Platinum</Link>
          </div>
          <div className={styles.footerColumn}>
            <h3>About Rajat</h3>
            <Link href="/#story">Our Story</Link>
            <Link href="/#hallmarking">Hallmarking guide</Link>
            <Link href="/#visit">Visit our showroom</Link>
            <span>Privacy policy pending</span>
            <span>Terms and conditions pending</span>
          </div>
          <div className={styles.footerColumn}>
            <h3>Contact</h3>
            <a href="https://wa.me/919926357777" target="_blank" rel="noopener noreferrer">WhatsApp: +91 9926357777</a>
            <a href="mailto:rajatgroup@gmail.com">rajatgroup@gmail.com</a>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <span>© 2026 Rajat Gems and Jewelleries</span>
          <span>Photography and catalogue listings are samples, not confirmed Rajat inventory.</span>
        </div>
      </footer>
    </main>
  );
}
