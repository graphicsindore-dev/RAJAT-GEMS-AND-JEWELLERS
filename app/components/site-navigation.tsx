"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import styles from "./site-navigation.module.css";

export default function SiteNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={styles.shell}>
      <button
        className={styles.mobileToggle}
        aria-label={menuOpen ? "Close main menu" : "Open main menu"}
        aria-expanded={menuOpen}
        aria-controls="site-primary-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <nav
        id="site-primary-navigation"
        aria-label="Primary navigation"
        className={menuOpen ? `${styles.navigation} ${styles.open}` : styles.navigation}
      >
        <details className={styles.dropdown}>
          <summary>Gold Jewellery <ChevronDown size={13} aria-hidden="true" /></summary>
          <div className={styles.submenu} role="group" aria-label="Gold and occasion jewellery">
            <Link href="/jewellery?mainCategory=gold" onClick={closeMenu}>Gold</Link>
            <Link href="/jewellery?mainCategory=diamond" onClick={closeMenu}>Diamond</Link>
            <Link href="/jewellery?q=platinum" onClick={closeMenu}>Platinum</Link>
            <Link href="/jewellery?q=wedding" onClick={closeMenu}>Wedding Collection</Link>
          </div>
        </details>
        <details className={styles.dropdown}>
          <summary>Silver Jewellery <ChevronDown size={13} aria-hidden="true" /></summary>
          <div className={styles.submenu} role="group" aria-label="Silver jewellery">
            <Link href="/jewellery?mainCategory=silver" onClick={closeMenu}>Fine Silver</Link>
          </div>
        </details>
        <Link href="/jewellery?mainCategory=silver&subcategory=gifting-articles" onClick={closeMenu}>Gifting</Link>
        <Link href="/#story" onClick={closeMenu}>Our Story</Link>
        <Link href="/#visit" onClick={closeMenu}>Visit Our Showroom</Link>
      </nav>
    </div>
  );
}
