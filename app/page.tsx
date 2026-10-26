"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowRight, CalendarDays, ChevronDown, Heart, Menu, Search, ShoppingBag, Sparkles, X } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/lib/cart/use-cart";
import { catalogueDataStatus, demoProducts, getCategoryName } from "@/lib/catalogue/products";

const categories = [
  { name: "Necklaces", note: "Made to be remembered", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=900&q=85" },
  { name: "Earrings", note: "A little brilliance", image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85" },
  { name: "Rings", note: "Everyday treasures", image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=900&q=85" },
  { name: "Bangles", note: "Tradition, reimagined", image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=85" },
];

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

  const openBooking = () => { setSent(false); setBookingOpen(true); };

  return (
    <main>
      <div className="announcement">
        <span>CRAFTING TIMELESS ELEGANCE SINCE 1977</span>
        <span className="announcement-right">A little something extraordinary <Sparkles size={12} /></span>
      </div>

      <header className="site-header">
        <button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <a href="#" className="brand" aria-label="Rajat Gems and Jewelleries home"><img src="/images/rajat-logo.svg" alt="Rajat Gems and Jewelleries — Crafting Timeless Elegance Since 1977" /></a>
        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"}>
          <a href="#collections" onClick={() => setMenuOpen(false)}>Collections</a>
          <a href="/jewellery" onClick={() => setMenuOpen(false)}>Jewellery <ChevronDown size={13} /></a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our Story</a>
          <button className="nav-appointment" onClick={() => { setMenuOpen(false); openBooking(); }}>Visit our showroom</button>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="Search" onClick={() => document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" })}><Search /></button>
          <button className="icon-button" aria-label="Wishlist" onClick={() => alert("Wishlist will be connected when the product catalogue is implemented.")}><Heart /></button>
          <Link className="icon-button bag-button" href="/cart" aria-label={`Shopping bag, ${itemCount} items`}><ShoppingBag /><span>{itemCount}</span></Link>
        </div>
      </header>

      <section className="hero">
        <div className="hero-image" role="img" aria-label="Fine jewellery editorial still life" />
        <div className="hero-shade" />
        <motion.div className="hero-content" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="eyebrow light-eyebrow"><span /> THE ART OF FINE JEWELLERY</p>
          <h1>For moments<br />that become <i>legacy.</i></h1>
          <p className="hero-copy">Jewellery that carries a feeling, holds a memory, and becomes a part of your story.</p>
          <div className="hero-ctas">
            <a href="/jewellery" className="button button-gold">Explore the collection <ArrowRight size={16} /></a>
            <button className="button button-outline" onClick={openBooking}><CalendarDays size={16} /> Book a private viewing</button>
          </div>
          <div className="hero-caption"><span>01 / 03</span><span>THE FOREVER EDITION</span><span className="caption-line" /></div>
        </motion.div>
        <div className="hero-side-note">RAJAT GEMS & JEWELLERIES <span>—</span> IN EVERY DETAIL, A STORY</div>
      </section>

      <section className="promise-strip">
        <div><span className="promise-symbol">✳</span><span><b>Crafted with care</b><small>Thoughtful design, lasting beauty</small></span></div>
        <div><span className="promise-symbol">◇</span><span><b>Quality you can trust</b><small>Ask us about purity & certification</small></span></div>
        <div><span className="promise-symbol">↗</span><span><b>A personal experience</b><small>Visit us for one-to-one guidance</small></span></div>
      </section>

      <section className="section categories-section" id="categories">
        <div className="section-heading">
          <div><p className="eyebrow">FIND YOUR FOREVER PIECE</p><h2>Jewellery for <i>every you.</i></h2></div>
          <a href="#collections" className="text-link">Explore all jewellery <ArrowRight size={15} /></a>
        </div>
        <div className="category-grid">
          {categories.map((item, i) => <a href="#featured" className="category-card" key={item.name}>
            <div className="category-image"><img src={item.image} alt={item.name} loading="lazy" /><span className="round-arrow"><ArrowDownRight size={18} /></span></div>
            <div className="category-meta"><div><h3>{item.name}</h3><p>{item.note}</p></div><span>0{i + 1}</span></div>
          </a>)}
        </div>
      </section>

      <section className="collection-feature" id="collections">
        <div className="collection-photo" />
        <div className="collection-copy">
          <p className="eyebrow">THE RAJAT SIGNATURE</p>
          <h2>Some things<br />are <i>forever.</i></h2>
          <p>From intimate everyday pieces to jewellery that marks your biggest moments, discover designs made to stay with you through every chapter.</p>
          <a href="#featured" className="button button-dark">Discover our collections <ArrowRight size={16} /></a>
          <span className="collection-index">THE SIGNATURE COLLECTION · 2026</span>
        </div>
      </section>

      <section className="section featured-section" id="featured">
        <div className="section-heading">
          <div><p className="eyebrow">SELECTED WITH LOVE</p><h2>Pieces to <i>treasure.</i></h2></div>
          <a href="#categories" className="text-link">View all pieces <ArrowRight size={15} /></a>
        </div>
        <div className="product-grid">
          {products.map((item) => <article className="product-card" key={item.slug}>
            <div className="product-image"><img src={item.image} alt={item.name} loading="lazy" />{item.tag && <span className="product-tag">{item.tag}</span>}<button className="product-heart" aria-label={`Save ${item.name}`} onClick={() => alert("Wishlist will be connected with the product catalogue.")}><Heart size={17} /></button><button className="quick-view" onClick={openBooking}>Enquire about this piece <ArrowRight size={14} /></button></div>
            <div className="product-info"><div><h3>{item.name}</h3><p>{item.type}</p></div><span className="product-price">Price on request</span></div>
          </article>)}
        </div>
        <p className="catalogue-note">
          {catalogueDataStatus === "demo"
            ? "Featured products and imagery are illustrative demo samples, not current inventory. Names and details are awaiting client confirmation."
            : catalogueDataStatus === "mixed"
              ? "Products marked “Demo sample” and their imagery are illustrative only; other entries use the client catalogue."
              : "Featured products use client-approved catalogue information. Prices are on request."}
        </p>
      </section>

      <section className="appointment-band">
        <div className="appointment-photo" />
        <div className="appointment-content"><p className="eyebrow light-eyebrow"><span /> YOUR MOMENT, YOUR WAY</p><h2>Jewellery is personal.<br /><i>Your experience should be too.</i></h2><p>Take your time, explore the details, and find the piece that feels like yours. We’d love to welcome you.</p><button className="button button-gold" onClick={openBooking}>Plan your visit <ArrowRight size={16} /></button></div>
      </section>

      <section className="story-section section" id="story">
        <div className="story-mark">R<span>✳</span></div>
        <div className="story-copy"><p className="eyebrow">OUR PROMISE</p><h2>Tradition in our hands.<br /><i>Tomorrow in our vision.</i></h2><p>At Rajat Gems and Jewelleries, every piece is an invitation to celebrate the people, milestones and memories that matter most. Discover your next heirloom with us.</p><a href="#collections" className="text-link">Discover our story <ArrowRight size={15} /></a></div>
      </section>

      <section className="newsletter">
        <p className="eyebrow">A NOTE FROM RAJAT</p><h2>Good things are <i>worth sharing.</i></h2><p>Be first to hear about new collections, special occasions and stories worth keeping.</p>
        <form onSubmit={(e) => { e.preventDefault(); alert("Newsletter signup will be connected to the client’s chosen email platform."); }}><input type="email" placeholder="Your email address" aria-label="Your email address" required /><button type="submit" aria-label="Subscribe"><ArrowRight /></button></form>
      </section>

      <footer className="footer">
        <div className="footer-top"><div className="footer-brand"><img src="/images/rajat-logo.svg" alt="Rajat Gems and Jewelleries" /><p>Crafting timeless elegance since 1977.</p></div><div><h4>EXPLORE</h4><a href="#categories">All jewellery</a><a href="#collections">Collections</a><a href="#featured">Featured pieces</a></div><div><h4>VISIT US</h4><button onClick={openBooking}>Book an appointment</button><a href="#story">Our story</a><a href="https://goo.gl/maps/qKshwjK4ATyezPdg8" target="_blank" rel="noopener noreferrer">G 35, City Centre, 570 M G Road, Indore</a><a href="https://goo.gl/maps/dxFfU9cAsceKSYot7" target="_blank" rel="noopener noreferrer">68, Bada Sarafa, Indore</a><a href="https://wa.me/919926357777" target="_blank" rel="noopener noreferrer">WhatsApp: +91 9926357777</a><a href="mailto:rajatgroup@gmail.com">rajatgroup@gmail.com</a><p className="footer-contact">Other listed numbers: <a href="tel:+917312434830">0731 2434830</a>, <a href="tel:+917312434831">0731 2434831</a>, <a href="tel:+917312434656">0731 2434656</a>, <a href="tel:+917312535481">0731 2535481</a>, <a href="tel:+919826011105">9826011105</a></p></div><div><h4>CLIENT CARE</h4><a href="#footer">Shipping & delivery</a><a href="#footer">Returns & exchange</a><a href="#footer">Privacy & terms</a></div></div>
        <div className="footer-bottom" id="footer"><span>© 2026 Rajat Gems and Jewelleries. All rights reserved.</span><span>DESIGNED FOR THE MOMENTS THAT MATTER.</span></div>
      </footer>

      {bookingOpen && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setBookingOpen(false); }}>
        <div className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
          <button className="modal-close" aria-label="Close appointment form" onClick={() => setBookingOpen(false)}><X /></button>
          {!sent ? <><p className="eyebrow">A PERSONAL WELCOME</p><h2 id="booking-title">Plan your <i>visit.</i></h2><p className="modal-intro">Share a few details and our team can help arrange your showroom experience.</p>
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
              <label>Your name<input required placeholder="Full name" /></label>
              <label>Mobile number<input required type="tel" pattern="[0-9+ ()-]{8,18}" placeholder="Phone number" /></label>
              <label>What would you like to explore?<select defaultValue=""><option value="" disabled>Select an interest</option><option>Bridal jewellery</option><option>Gold jewellery</option><option>Diamond jewellery</option><option>Everyday jewellery</option><option>Custom enquiry</option></select></label>
              <div className="form-row"><label>Preferred date<input type="date" min={new Date().toISOString().split("T")[0]} required /></label><label>Preferred time<select defaultValue="11:00 AM"><option>11:00 AM</option><option>12:00 PM</option><option>2:00 PM</option><option>3:00 PM</option><option>4:00 PM</option><option>5:00 PM</option></select></label></div>
              <button className="button button-dark form-submit" type="submit">Request appointment <ArrowRight size={16} /></button>
              <small className="form-disclaimer">Prototype only: this request is not sent to the business until a booking backend is connected.</small>
            </form>
          </> : <div className="booking-success"><div className="success-icon">✓</div><p className="eyebrow">THANK YOU</p><h2>One step closer<br />to <i>your forever piece.</i></h2><p>This is a design preview. Appointment submission will be connected to the showroom booking system in a later phase.</p><button className="button button-dark" onClick={() => setBookingOpen(false)}>Back to homepage</button></div>}
        </div>
      </div>}
    </main>
  );
}
