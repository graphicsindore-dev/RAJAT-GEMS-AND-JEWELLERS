"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import styles from "./site-navigation.module.css";

type MenuLink = { label: string; href: string };
type MenuGroup = { title: string; links: MenuLink[] };
type NavigationCategory = {
  key: string;
  label: string;
  image: string;
  groups: MenuGroup[];
};

const navigationCategories: NavigationCategory[] = [
  {
    key: "gold",
    label: "Gold Jewellery",
    image: "/images/hero/hero-gold-desktop-photo.jpg",
    groups: [
      { title: "Explore gold", links: [
        { label: "All gold jewellery", href: "/jewellery?mainCategory=gold" },
        { label: "Gold rings", href: "/jewellery?mainCategory=gold&category=rings" },
        { label: "Gold earrings", href: "/jewellery?mainCategory=gold&category=earrings" },
      ] },
      { title: "Browse by type", links: [
        { label: "Necklaces", href: "/jewellery?mainCategory=gold&category=necklaces" },
        { label: "Bangles", href: "/jewellery?mainCategory=gold&category=bangles" },
        { label: "Gold coins", href: "/jewellery?mainCategory=coins&subcategory=gold-coins" },
      ] },
    ],
  },
  {
    key: "diamond",
    label: "Diamond Jewellery",
    image: "/images/hero/hero-diamond-desktop-photo.jpg",
    groups: [
      { title: "Explore diamonds", links: [
        { label: "All diamond jewellery", href: "/jewellery?mainCategory=diamond" },
        { label: "Diamond rings", href: "/jewellery?mainCategory=diamond&category=rings" },
        { label: "Diamond earrings", href: "/jewellery?mainCategory=diamond&category=earrings" },
      ] },
      { title: "Browse by type", links: [
        { label: "Necklaces", href: "/jewellery?mainCategory=diamond&category=necklaces" },
        { label: "Bangles", href: "/jewellery?mainCategory=diamond&category=bangles" },
      ] },
    ],
  },
  {
    key: "silver",
    label: "Silver Jewellery",
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1000&q=85",
    groups: [
      { title: "Explore silver", links: [
        { label: "Fine Silver", href: "/jewellery?mainCategory=silver" },
        { label: "Silver jewellery", href: "/jewellery?mainCategory=silver&category=necklaces" },
        { label: "Silver articles", href: "/jewellery?mainCategory=silver&subcategory=silver-articles" },
      ] },
      { title: "Gifts & keepsakes", links: [
        { label: "Silver gifting", href: "/jewellery?mainCategory=silver&subcategory=gifting-articles" },
        { label: "Silver coins", href: "/jewellery?mainCategory=coins&subcategory=silver-coins" },
      ] },
    ],
  },
  {
    key: "platinum",
    label: "Platinum Jewellery",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85",
    groups: [
      { title: "Explore platinum", links: [
        { label: "Platinum search", href: "/jewellery?q=platinum" },
        { label: "Rings", href: "/jewellery?q=platinum&category=rings" },
        { label: "Earrings", href: "/jewellery?q=platinum&category=earrings" },
      ] },
    ],
  },
  {
    key: "gifting",
    label: "Gifting",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=85",
    groups: [
      { title: "Explore gifting", links: [
        { label: "Silver gifts", href: "/jewellery?mainCategory=silver&subcategory=gifting-articles" },
        { label: "Gold gift articles", href: "/jewellery?mainCategory=artifacts&subcategory=gold-gift-artifacts" },
        { label: "Silver articles", href: "/jewellery?mainCategory=silver&subcategory=silver-articles" },
      ] },
      { title: "More to discover", links: [
        { label: "Gold coins", href: "/jewellery?mainCategory=coins&subcategory=gold-coins" },
        { label: "Silver coins", href: "/jewellery?mainCategory=coins&subcategory=silver-coins" },
      ] },
    ],
  },
  {
    key: "wedding",
    label: "Wedding Collection",
    image: "/images/hero/hero-bridal-desktop-photo.jpg",
    groups: [
      { title: "Wedding collection", links: [
        { label: "Wedding search", href: "/jewellery?q=wedding" },
        { label: "Bridal search", href: "/jewellery?q=bridal" },
        { label: "Gold bangles", href: "/jewellery?mainCategory=gold&category=bangles" },
      ] },
    ],
  },
];

function CategoryLinks({ category, onNavigate }: { category: NavigationCategory; onNavigate: () => void }) {
  return (
    <>
      {category.groups.map((group) => (
        <div className={styles.menuColumn} key={group.title}>
          <h3>{group.title}</h3>
          {group.links.map((item) => (
            <Link href={item.href} key={item.label} onClick={onNavigate}>{item.label}</Link>
          ))}
        </div>
      ))}
    </>
  );
}

export default function SiteNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const closeMenu = () => {
    setActiveMenu(null);
    setMenuOpen(false);
  };
  const cancelClose = () => {
    if (closeTimer.current !== undefined) window.clearTimeout(closeTimer.current);
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setActiveMenu(null), 180);
  };

  return (
    <div
      className={styles.shell}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") cancelClose(); }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") scheduleClose(); }}
      onKeyDown={(event) => {
        if (event.key === "Escape") closeMenu();
      }}
    >
      <button
        className={styles.mobileToggle}
        type="button"
        aria-label={menuOpen ? "Close main menu" : "Open main menu"}
        aria-expanded={menuOpen}
        aria-controls="site-primary-navigation"
        onClick={() => { setMenuOpen(!menuOpen); setActiveMenu(null); }}
      >
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      <nav
        id="site-primary-navigation"
        aria-label="Primary navigation"
        className={menuOpen ? styles.navigation + " " + styles.open : styles.navigation}
      >
        {navigationCategories.map((category) => (
          <div className={styles.categoryItem} key={category.key}>
            <button
              type="button"
              className={styles.categoryButton}
              aria-expanded={activeMenu === category.key}
              aria-controls={"desktop-panel-" + category.key + " mobile-panel-" + category.key}
              onPointerEnter={(event) => { if (event.pointerType === "mouse") setActiveMenu(category.key); }}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) setActiveMenu(category.key);
              }}
              onClick={() => {
                if (window.matchMedia("(max-width: 900px)").matches) {
                  setActiveMenu(activeMenu === category.key ? null : category.key);
                } else {
                  setActiveMenu(category.key);
                }
              }}
            >
              {category.label}<ChevronDown size={13} aria-hidden="true" />
            </button>
            <div className={styles.mobileSubmenu} id={"mobile-panel-" + category.key} hidden={activeMenu !== category.key}>
              <CategoryLinks category={category} onNavigate={closeMenu} />
            </div>
            <div
              className={styles.megaMenu}
              id={"desktop-panel-" + category.key}
              aria-label={category.label + " navigation"}
              hidden={activeMenu !== category.key}
            >
              <div className={styles.menuGroups}>
                <CategoryLinks category={category} onNavigate={closeMenu} />
              </div>
              <div className={styles.menuImage}>
                <img src={category.image} alt="Illustrative sample jewellery campaign image; not Rajat inventory." />
                <span>Illustrative sample image</span>
              </div>
            </div>
          </div>
        ))}
        <Link href="/#story" onClick={closeMenu}>Our Story</Link>
        <Link href="/#visit" onClick={closeMenu}>Visit Our Showroom</Link>
      </nav>
    </div>
  );
}
