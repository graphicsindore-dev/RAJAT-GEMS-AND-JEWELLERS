import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Search } from "lucide-react";
import {
  catalogueMainCategories,
  catalogueDataStatus,
  demoProducts,
  getCatalogueSubcategories,
  getCategoryName,
  jewelleryCategories,
  type CatalogueMainCategorySlug,
  type CatalogueSubcategorySlug,
  type JewelleryCategorySlug,
} from "@/lib/catalogue/products";
import CategorySelects from "./category-selects";
import styles from "./catalogue.module.css";

export const metadata: Metadata = {
  title: "Jewellery Catalogue | Rajat Gems and Jewelleries",
  description: "Explore the Rajat Gems and Jewelleries catalogue by jewellery category.",
};

type SortOption = "featured" | "name-asc" | "name-desc" | "category";

type JewelleryPageProps = {
  searchParams: Promise<{
    category?: string | string[];
    mainCategory?: string | string[];
    subcategory?: string | string[];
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
  // Filters, search and sort all come from the URL (?mainCategory=gold&q=ring&sort=name-asc),
  // so this page is rendered on the server and links can be shared.
  const params = await searchParams;
  const categoryParam = firstValue(params.category);
  const requestedLegacyCategory: JewelleryCategorySlug | "all" =
    jewelleryCategories.find((item) => item.slug === categoryParam)?.slug ?? "all";
  const mainCategoryParam = firstValue(params.mainCategory);
  const mainCategory: CatalogueMainCategorySlug | "all" =
    catalogueMainCategories.find((item) => item.slug === mainCategoryParam)?.slug ?? "all";
  const availableSubcategories = getCatalogueSubcategories(mainCategory);
  const subcategoryParam = firstValue(params.subcategory);
  const subcategory: CatalogueSubcategorySlug | "all" =
    availableSubcategories.find((item) => item.slug === subcategoryParam)?.slug ?? "all";
  // The old `category` parameter remains supported for product-detail links,
  // but is ignored when the hierarchical category filters are in use.
  const category: JewelleryCategorySlug | "all" =
    mainCategory === "all" && subcategory === "all" ? requestedLegacyCategory : "all";
  const searchQuery = firstValue(params.q).trim();
  const sortParam = firstValue(params.sort);
  const sortBy = isSortOption(sortParam) ? sortParam : "featured";

  // Search: every word typed must match the start of some word in the product name.
  // "dia stu" finds "Petal Diamond Studs".
  const searchTokens = searchQuery.toLowerCase().split(/\s+/).filter(Boolean);
  const displayedProducts = demoProducts.filter((product) => {
    const inCategory = category === "all" || product.category === category;
    const inMainCategory = mainCategory === "all" || product.mainCategory === mainCategory;
    const inSubcategory = subcategory === "all" || product.subcategory === subcategory;
    const productWords = product.name.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
    const matchesSearch = searchTokens.every((token) => productWords.some((word) => word.startsWith(token)));
    return inCategory && inMainCategory && inSubcategory && matchesSearch;
  });

  // "featured" keeps the order from products.ts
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
          <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Jewellery</span>
        </nav>

        <section className={styles.intro} aria-labelledby="catalogue-title">
          <p className={styles.eyebrow}><span aria-hidden="true" /> THE RAJAT COLLECTION</p>
          <h1 id="catalogue-title">Jewellery for <i>every you.</i></h1>
          <p className={styles.introCopy}>
            {catalogueDataStatus === "demo"
              ? "Explore pieces for the moments you want to keep close. This catalogue is a design preview with illustrative sample products and imagery."
              : catalogueDataStatus === "mixed"
                ? "Explore client-approved products alongside clearly marked illustrative samples. Product details and images are identified in the catalogue."
                : "Explore client-approved jewellery pieces for the moments you want to keep close."}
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
              {catalogueDataStatus === "demo" ? "Demo product data" : catalogueDataStatus === "mixed" ? "Demo and client products" : "Product catalogue"}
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

            <CategorySelects
              key={`${mainCategory}:${subcategory}`}
              mainCategory={mainCategory}
              subcategory={subcategory}
            />

            {category !== "all" && <input type="hidden" name="category" value={category} />}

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
              {displayedProductCount} {displayedProductCount === 1 ? "piece" : "pieces"} in {catalogueDataStatus === "demo" ? "this demo catalogue" : "this catalogue"}
            </p>
            {(category !== "all" || mainCategory !== "all" || subcategory !== "all" || searchQuery || sortBy !== "featured") && <Link className={styles.clearLink} href="/jewellery">Clear filters</Link>}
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
                          aria-label={`${product.name}${product.isDemo ? " demo sample" : ""} image`}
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
              <p>
                {mainCategory !== "all" || subcategory !== "all"
                  ? "No products have verified assignments for this main category and subcategory yet. Try another selection or clear the filters."
                  : "Try a different product name or choose another piece type to continue exploring."}
              </p>
              <Link className={styles.resetButton} href="/jewellery">View all pieces <ArrowRight size={15} aria-hidden="true" /></Link>
            </div>
          )}

          <p className={styles.catalogueDisclaimer}>
            {catalogueDataStatus === "demo"
              ? "Sample products and imagery are for catalogue preview only. Product details and pricing remain to be confirmed."
              : catalogueDataStatus === "mixed"
                ? "Products marked “Demo sample” and their imagery are illustrative only. Other product details have been supplied for the client catalogue."
                : "Product details have been supplied for the client catalogue. Prices remain on request."}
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
