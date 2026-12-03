"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, CalendarDays, ChevronDown, Heart, Menu, Search, ShoppingBag, Sparkles, X } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/lib/cart/use-cart";
import { catalogueDataStatus, demoProducts, getCategoryName } from "@/lib/catalogue/products";
import styles from "./home.module.css";

// Four category cards on the homepage. Images are Unsplash placeholders for now.
const categories = [
  { name: "Necklaces", note: "Made to be remembered", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85" },
  { name: "Earrings", note: "A little brilliance", image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85" },
  { name: "Rings", note: "Everyday treasures", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85" },
  { name: "Bangles", note: "Tradition, reimagined", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85" },
];

// Featured section = first 4 products from products.ts
const products = demoProducts.slice(0, 4).map((product) => ({
  ...product,
  type: getCategoryName(product.category),
  tag: product.isDemo ? "DEMO SAMPLE" : "",
}));

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const { itemCount } = useCart();

  // always reopen the form fresh, not on the old "thank you" screen
  const openBooking = () => { setSent(false); setBookingOpen(true); };

  return (
    <main>
      <div className={styles.announcement}>
        <span>CRAFTING TIMELESS ELEGANCE SINCE 1977</span>
        <span className={styles.announcementRight}>A little something extraordinary <Sparkles size={12} /></span>
      </div>

      <header className={styles.siteHeader}>
        <button className={`${styles.iconButton} ${styles.mobileMenu}`} aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <a href="#" className={styles.brand} aria-label="Rajat Gems and Jewelleries home"><img src="/images/rajat-logo.svg" alt="Rajat Gems and Jewelleries — Crafting Timeless Elegance Since 1977" /></a>
        <nav className={menuOpen ? `${styles.mainNav} ${styles.navOpen}` : styles.mainNav}>
          <a href="#collections" onClick={() => setMenuOpen(false)}>Collections</a>
          <a href="/jewellery" onClick={() => setMenuOpen(false)}>Jewellery <ChevronDown size={13} /></a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our Story</a>
          <button className={styles.navAppointment} onClick={() => { setMenuOpen(false); openBooking(); }}>Visit our showroom</button>
        </nav>
        <div className={styles.headerActions}>
          <button className={styles.iconButton} aria-label="Search" onClick={() => document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" })}><Search /></button>
          <button className={styles.iconButton} aria-label="Wishlist" onClick={() => alert("Wishlist will be connected when the product catalogue is implemented.")}><Heart /></button>
          <Link className={`${styles.iconButton} ${styles.bagButton}`} href="/cart" aria-label={`Shopping bag, ${itemCount} items`}><ShoppingBag /><span>{itemCount}</span></Link>
        </div>
      </header>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroImage} role="img" aria-label="Fine jewellery editorial still life" />
        <div className={styles.heroShade} />
        <motion.div className={styles.heroContent} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className={`${styles.eyebrow} ${styles.lightEyebrow}`}><span /> THE ART OF FINE JEWELLERY</p>
          <h1>For moments<br />that become <i>legacy.</i></h1>
          <p className={styles.heroCopy}>Jewellery that carries a feeling, holds a memory, and becomes a part of your story.</p>
          <div className={styles.heroCtas}>
            <a href="/jewellery" className={`${styles.button} ${styles.buttonGold}`}>Explore the collection <ArrowRight size={16} /></a>
            <button className={`${styles.button} ${styles.buttonOutline}`} onClick={openBooking}><CalendarDays size={16} /> Book a private viewing</button>
          </div>
          <div className={styles.heroCaption}><span>01 / 03</span><span>THE FOREVER EDITION</span><span className={styles.captionLine} /></div>
        </motion.div>
        <div className={styles.heroSideNote}>RAJAT GEMS & JEWELLERIES <span>—</span> IN EVERY DETAIL, A STORY</div>
      </section>

      <section className={styles.promiseStrip}>
        <div><span className={styles.promiseSymbol}>✳</span><span><b>Crafted with care</b><small>Thoughtful design, lasting beauty</small></span></div>
        <div><span className={styles.promiseSymbol}>◇</span><span><b>Quality you can trust</b><small>Ask us about purity & certification</small></span></div>
        <div><span className={styles.promiseSymbol}>↗</span><span><b>A personal experience</b><small>Visit us for one-to-one guidance</small></span></div>
      </section>

      <section className={styles.section} id="categories">
        <div className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>FIND YOUR FOREVER PIECE</p><h2>Jewellery for <i>every you.</i></h2></div>
          <a href="#collections" className={styles.textLink}>Explore all jewellery <ArrowRight size={15} /></a>
        </div>
        <div className={styles.categoryGrid}>
          {categories.map((item, i) => <a href="#featured" className={styles.categoryCard} key={item.name}>
            <div className={styles.categoryImage}><img src={item.image} alt={item.name} loading="lazy" /><span className={styles.roundArrow}><ArrowDownRight size={18} /></span></div>
            <div className={styles.categoryMeta}><div><h3>{item.name}</h3><p>{item.note}</p></div><span>0{i + 1}</span></div>
          </a>)}
        </div>
      </section>

      {/* Signature collection banner */}
      <section className={styles.collectionFeature} id="collections">
        <div className={styles.collectionPhoto} />
        <div className={styles.collectionCopy}>
          <p className={styles.eyebrow}>THE RAJAT SIGNATURE</p>
          <h2>Some things<br />are <i>forever.</i></h2>
          <p>From intimate everyday pieces to jewellery that marks your biggest moments, discover designs made to stay with you through every chapter.</p>
          <a href="#featured" className={`${styles.button} ${styles.buttonDark}`}>Discover our collections <ArrowRight size={16} /></a>
          <span className={styles.collectionIndex}>THE SIGNATURE COLLECTION · 2026</span>
        </div>
      </section>

      {/* Featured pieces (first 4 products) */}
      <section className={`${styles.section} ${styles.featuredSection}`} id="featured">
        <div className={styles.sectionHeading}>
          <div><p className={styles.eyebrow}>SELECTED WITH LOVE</p><h2>Pieces to <i>treasure.</i></h2></div>
          <a href="#categories" className={styles.textLink}>View all pieces <ArrowRight size={15} /></a>
        </div>
        <div className={styles.productGrid}>
          {products.map((item) => <article className={styles.productCard} key={item.slug}>
            <div className={styles.productImage}><img src={item.image} alt={item.name} loading="lazy" />{item.tag && <span className={styles.productTag}>{item.tag}</span>}<button className={styles.productHeart} aria-label={`Save ${item.name}`} onClick={() => alert("Wishlist will be connected with the product catalogue.")}><Heart size={17} /></button><button className={styles.quickView} onClick={openBooking}>Enquire about this piece <ArrowRight size={14} /></button></div>
            <div className={styles.productInfo}><div><h3>{item.name}</h3><p>{item.type}</p></div><span className={styles.productPrice}>Price on request</span></div>
          </article>)}
        </div>
        <p className={styles.catalogueNote}>
          {catalogueDataStatus === "demo"
            ? "Featured products and imagery are illustrative demo samples, not current inventory. Names and details are awaiting client confirmation."
            : catalogueDataStatus === "mixed"
              ? "Products marked “Demo sample” and their imagery are illustrative only; other entries use the client catalogue."
              : "Featured products use client-approved catalogue information. Prices are on request."}
        </p>
      </section>

      <section className={styles.appointmentBand}>
        <div className={styles.appointmentPhoto} />
        <div className={styles.appointmentContent}><p className={`${styles.eyebrow} ${styles.lightEyebrow}`}><span /> YOUR MOMENT, YOUR WAY</p><h2>Jewellery is personal.<br /><i>Your experience should be too.</i></h2><p>Take your time, explore the details, and find the piece that feels like yours. We’d love to welcome you.</p><button className={`${styles.button} ${styles.buttonGold}`} onClick={openBooking}>Plan your visit <ArrowRight size={16} /></button></div>
      </section>

      <section className={`${styles.storySection} ${styles.section}`} id="story">
        <div className={styles.storyMark}>R<span>✳</span></div>
        <div className={styles.storyCopy}><p className={styles.eyebrow}>OUR PROMISE</p><h2>Tradition in our hands.<br /><i>Tomorrow in our vision.</i></h2><p>At Rajat Gems and Jewelleries, every piece is an invitation to celebrate the people, milestones and memories that matter most. Discover your next heirloom with us.</p><a href="#collections" className={styles.textLink}>Discover our story <ArrowRight size={15} /></a></div>
      </section>

      <section className={styles.newsletter}>
        <p className={styles.eyebrow}>A NOTE FROM RAJAT</p><h2>Good things are <i>worth sharing.</i></h2><p>Be first to hear about new collections, special occasions and stories worth keeping.</p>
        <form onSubmit={(e) => { e.preventDefault(); alert("Newsletter signup will be connected to the client’s chosen email platform."); }}><input type="email" placeholder="Your email address" aria-label="Your email address" required /><button type="submit" aria-label="Subscribe"><ArrowRight /></button></form>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerTop}><div className={styles.footerBrand}><img src="/images/rajat-logo.svg" alt="Rajat Gems and Jewelleries" /><p>Crafting timeless elegance since 1977.</p></div><div><h4>EXPLORE</h4><a href="#categories">All jewellery</a><a href="#collections">Collections</a><a href="#featured">Featured pieces</a></div><div><h4>VISIT US</h4><button onClick={openBooking}>Book an appointment</button><a href="#story">Our story</a><a href="https://goo.gl/maps/qKshwjK4ATyezPdg8" target="_blank" rel="noopener noreferrer">G 35, City Centre, 570 M G Road, Indore</a><a href="https://goo.gl/maps/dxFfU9cAsceKSYot7" target="_blank" rel="noopener noreferrer">68, Bada Sarafa, Indore</a><a href="https://wa.me/919926357777" target="_blank" rel="noopener noreferrer">WhatsApp: +91 9926357777</a><a href="mailto:rajatgroup@gmail.com">rajatgroup@gmail.com</a><p className={styles.footerContact}>Other listed numbers: <a href="tel:+917312434830">0731 2434830</a>, <a href="tel:+917312434831">0731 2434831</a>, <a href="tel:+917312434656">0731 2434656</a>, <a href="tel:+917312535481">0731 2535481</a>, <a href="tel:+919826011105">9826011105</a></p></div><div><h4>CLIENT CARE</h4><a href="#footer">Shipping & delivery</a><a href="#footer">Returns & exchange</a><a href="#footer">Privacy & terms</a></div></div>
        <div className={styles.footerBottom} id="footer"><span>© 2026 Rajat Gems and Jewelleries. All rights reserved.</span><span>DESIGNED FOR THE MOMENTS THAT MATTER.</span></div>
      </footer>

      {/* Appointment popup. Prototype only: the form is not sent anywhere yet, submit just shows the thank-you screen */}
      {bookingOpen && <div className={styles.modalBackdrop} onMouseDown={(e) => { if (e.target === e.currentTarget) setBookingOpen(false); }}>
        <div className={styles.bookingModal} role="dialog" aria-modal="true" aria-labelledby="booking-title">
          <button className={styles.modalClose} aria-label="Close appointment form" onClick={() => setBookingOpen(false)}><X /></button>
          {!sent ? <><p className={styles.eyebrow}>A PERSONAL WELCOME</p><h2 id="booking-title">Plan your <i>visit.</i></h2><p className={styles.modalIntro}>Share a few details and our team can help arrange your showroom experience.</p>
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <label>Your name<input required placeholder="Full name" /></label>
              <label>Mobile number<input required type="tel" pattern="[0-9+ ()-]{8,18}" placeholder="Phone number" /></label>
              <label>What would you like to explore?<select defaultValue=""><option value="" disabled>Select an interest</option><option>Bridal jewellery</option><option>Gold jewellery</option><option>Diamond jewellery</option><option>Everyday jewellery</option><option>Custom enquiry</option></select></label>
              <div className={styles.formRow}><label>Preferred date<input type="date" min={new Date().toISOString().split("T")[0]} required /></label><label>Preferred time<select defaultValue="11:00 AM"><option>11:00 AM</option><option>12:00 PM</option><option>2:00 PM</option><option>3:00 PM</option><option>4:00 PM</option><option>5:00 PM</option></select></label></div>
              <button className={`${styles.button} ${styles.buttonDark} ${styles.formSubmit}`} type="submit">Request appointment <ArrowRight size={16} /></button>
              <small className={styles.formDisclaimer}>Prototype only: this request is not sent to the business until a booking backend is connected.</small>
            </form>
          </> : <div className={styles.bookingSuccess}><div className={styles.successIcon}>✓</div><p className={styles.eyebrow}>THANK YOU</p><h2>One step closer<br />to <i>your forever piece.</i></h2><p>This is a design preview. Appointment submission will be connected to the showroom booking system in a later phase.</p><button className={`${styles.button} ${styles.buttonDark}`} onClick={() => setBookingOpen(false)}>Back to homepage</button></div>}
        </div>
      </div>}
    </main>
  );
}
