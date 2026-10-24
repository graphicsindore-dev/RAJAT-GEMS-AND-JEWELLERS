import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import {
  catalogueDataStatus,
  demoProducts,
  getCategoryName,
  jewelleryCategories,
  type JewelleryCategorySlug,
} from "@/lib/catalogue/products";
import styles from "./catalogue.module.css";

export const metadata: Metadata = {
  title: "Jewellery Catalogue | Rajat Gems and Jewelleries",
  description: "Explore the Rajat Gems and Jewelleries catalogue by jewellery category.",
};

type SortOption = "featured" | "name-asc" | "name-desc" | "category";

type JewelleryPageProps = {
  searchParams: Promise<{
    category?: string | string[];
    q?: string | string[];
    sort?: string | string[];
  }>;
};

const sortOptions: readonly { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured order" },
  { value: "name-asc", label: "Name: A to Z" },
  { value: "name-desc", label: "Name: Z to A" },
  { value: "category", label: "Category" },
];

function firstValue(value?: string | string[]): string {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function isSortOption(value: string): value is SortOption {
  return sortOptions.some((option) => option.value === value);
}

export default async function JewelleryPage({ searchParams }: JewelleryPageProps) {
  const params = await searchParams;
  const categoryParam = firstValue(params.category);
  const category: JewelleryCategorySlug | "all" =
    jewelleryCategories.find((item) => item.slug === categoryParam)?.slug ?? "all";
  const searchQuery = firstValue(params.q).trim();
  const sortParam = firstValue(params.sort);
  const sortBy = isSortOption(sortParam) ? sortParam : "featured";

  const searchTokens = searchQuery.toLowerCase().split(/\s+/).filter(Boolean);
  const displayedProducts = demoProducts.filter((product) => {
    const inCategory = category === "all" || product.category === category;
    const productWords = product.name.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    const matchesSearch = searchTokens.every((token) => productWords.some((word) => word.startsWith(token)));
    return inCategory && matchesSearch;
  });

  if (sortBy === "name-asc") {
    displayedProducts.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortBy === "name-desc") {
    displayedProducts.sort((a, b) => b.name.localeCompare(a.name));
  } else if (sortBy === "category") {
    displayedProducts.sort(
      (a, b) => getCategoryName(a.category).localeCompare(getCategoryName(b.category)) || a.name.localeCompare(b.name),
    );
  }
  const displayedProductCount = displayedProducts.length;

  return (
    <main className={styles.page}>
      <div className={styles.announcement}>
        <span>CRAFTING TIMELESS ELEGANCE</span>
        <span>DEMO CATALOGUE · ILLUSTRATIVE SAMPLES</span>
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
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Jewellery</span>
        </nav>

        <section className={styles.intro} aria-labelledby="catalogue-title">
          <p className={styles.eyebrow}><span aria-hidden="true" /> THE RAJAT COLLECTION</p>
          <h1 id="catalogue-title">Jewellery for <i>every you.</i></h1>
          <p className={styles.introCopy}>
            Explore pieces for the moments you want to keep close. This catalogue is a design preview with illustrative sample products and imagery.
          </p>
          <div className={styles.introFoot}>
            <span>Discover by category</span>
            <span className={styles.introRule} aria-hidden="true" />
            <span>Prices shown on request</span>
          </div>
          <div className={styles.introSeal} aria-hidden="true"><span>R</span><small>RG</small></div>
        </section>

        <section className={styles.catalogue} aria-labelledby="pieces-title">
          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>A THOUGHTFUL SELECTION</p>
              <h2 id="pieces-title">Explore the pieces</h2>
            </div>
            <p className={styles.demoNote}>
              <span className={styles.demoDot} aria-hidden="true" />
              {catalogueDataStatus === "demo" ? "Demo product data" : "Product catalogue"}
            </p>
          </div>

          <form className={styles.filters} action="/jewellery" method="get" role="search">
            <label className={styles.searchField}>
              <span>Search pieces</span>
              <span className={styles.searchInputWrap}>
                <Search size={17} strokeWidth={1.5} aria-hidden="true" />
                <input type="search" name="q" placeholder="Try a product name" defaultValue={searchQuery} />
              </span>
            </label>

            <label className={styles.selectField}>
              <span>Category</span>
              <select name="category" defaultValue={category}>
                <option value="all">All jewellery</option>
                {jewelleryCategories.map((item) => <option value={item.slug} key={item.slug}>{item.name}</option>)}
              </select>
            </label>

            <label className={styles.selectField}>
              <span>Sort by</span>
              <select name="sort" defaultValue={sortBy}>
                {sortOptions.map((option) => <option value={option.value} key={option.value}>{option.label}</option>)}
              </select>
            </label>

            <button className={styles.applyButton} type="submit">Apply filters <ArrowRight size={15} aria-hidden="true" /></button>
          </form>

          <div className={styles.resultsBar}>
            <p role="status" aria-live="polite">
              {displayedProductCount} {displayedProductCount === 1 ? "piece" : "pieces"} in this demo catalogue
            </p>
            {(category !== "all" || searchQuery || sortBy !== "featured") && <Link className={styles.clearLink} href="/jewellery">Clear filters</Link>}
          </div>

          {displayedProductCount > 0 ? (
            <ul className={styles.productGrid}>
              {displayedProducts.map((product) => {
                const categoryName = getCategoryName(product.category);
                return (
                  <li className={styles.productCard} key={product.slug}>
                    <Link className={styles.productLink} href={`/products/${product.slug}`}>
                      <div className={styles.imageFrame}>
                        <div
                          className={styles.productImage}
                          role="img"
                          aria-label={`${product.name} sample image`}
                          style={{ backgroundImage: `url("${product.image}")` }}
                        />
                        {product.isDemo && <span className={styles.sampleBadge}>Demo sample</span>}
                        <span className={styles.imageArrow} aria-hidden="true"><ArrowUpRight size={17} strokeWidth={1.5} /></span>
                      </div>
                      <div className={styles.productInfo}>
                        <div className={styles.productTitle}>
                          <span>{categoryName}</span>
                          <h3>{product.name}</h3>
                        </div>
                        <p className={styles.price}>Price on request</p>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon} aria-hidden="true"><Search size={20} strokeWidth={1.4} /></div>
              <p className={styles.eyebrow}>A QUIETER SEARCH</p>
              <h3>No pieces found</h3>
              <p>Try a different product name or choose another category to continue exploring.</p>
              <Link className={styles.resetButton} href="/jewellery">View all pieces <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
          )}

          <p className={styles.catalogueDisclaimer}>
            Sample products and imagery are for catalogue preview only. Product details and pricing remain to be confirmed.
          </p>
        </section>
      </div>

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Link href="/" className={styles.footerBrand}>Rajat Gems <span>&</span> Jewelleries</Link>
          <p>Crafting timeless elegance</p>
          <Link className={styles.footerLink} href="/">Return to homepage <ArrowRight size={14} aria-hidden="true" /></Link>
        </div>
      </footer>
    </main>
  );
}
