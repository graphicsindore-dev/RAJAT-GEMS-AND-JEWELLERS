export type JewelleryCategorySlug = "necklaces" | "earrings" | "rings" | "bangles";

export type JewelleryCategory = Readonly<{
  slug: JewelleryCategorySlug;
  name: string;
  note: string;
  image: string;
}>;

export type CatalogueMainCategorySlug = "gold" | "diamond" | "silver" | "gemstone" | "artifacts" | "coins";

export type CatalogueSubcategorySlug =
  | "rings"
  | "earrings"
  | "bracelets"
  | "necklace"
  | "nose-pins"
  | "chains"
  | "bangles"
  | "pendants-and-sets"
  | "necklaces-and-sets"
  | "bangles-and-bracelets"
  | "mangalsutra"
  | "anklets"
  | "maang-tikka"
  | "waist-belts"
  | "haath-phool"
  | "crowns"
  | "accessories"
  | "silver-articles"
  | "idols"
  | "pooja-items"
  | "gifting-articles"
  | "silver-artifacts"
  | "gold-gift-artifacts"
  | "silver-coins"
  | "gold-coins";

export type CatalogueSubcategory = Readonly<{
  slug: CatalogueSubcategorySlug;
  name: string;
}>;

export type CatalogueMainCategory = Readonly<{
  slug: CatalogueMainCategorySlug;
  name: string;
  subcategories: readonly CatalogueSubcategory[];
}>;

export type CataloguePriceVisibility = "on-request" | "show" | "hidden";

export type CatalogueProduct = Readonly<{
  /** Client-supplied stock keeping unit, when available. Cart IDs remain slugs. */
  sku?: string;
  slug: string;
  name: string;
  /** Legacy piece type retained for existing catalogue filters and links. */
  category: JewelleryCategorySlug;
  /** Only set when the product's material group and subcategory are verified. */
  mainCategory?: CatalogueMainCategorySlug;
  subcategory?: CatalogueSubcategorySlug;
  /** Primary image retained for existing catalogue, detail, cart, and checkout views. */
  image: string;
  /** Additional product image paths, with the primary image first when supplied. */
  images?: readonly string[];
  description?: string;
  material?: string;
  purity?: string;
  weight?: string;
  size?: string;
  stoneDetails?: string;
  /** Client-confirmed hallmarking information, kept as supplied text. */
  hallmarkingDetails?: string;
  /** Other client-confirmed specifications, recorded as supplied text. */
  additionalSpecifications?: string;
  price?: number | null;
  priceVisibility: CataloguePriceVisibility;
  availability?: string;
  /** True for illustrative entries; set false only for client-approved inventory. */
  isDemo: boolean;
}>;

// These categories are taken from the existing homepage catalogue cards.
export const jewelleryCategories: readonly JewelleryCategory[] = [
  {
    slug: "necklaces",
    name: "Necklaces",
    note: "Made to be remembered",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1000&q=85",
  },
  {
    slug: "earrings",
    name: "Earrings",
    note: "A little brilliance",
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1000&q=85",
  },
  {
    slug: "rings",
    name: "Rings",
    note: "Everyday treasures",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1000&q=85",
  },
  {
    slug: "bangles",
    name: "Bangles",
    note: "Tradition, reimagined",
    image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1000&q=85",
  },
];

const subcategories = {
  rings: { slug: "rings", name: "Rings" },
  earrings: { slug: "earrings", name: "Earrings" },
  bracelets: { slug: "bracelets", name: "Bracelets" },
  necklace: { slug: "necklace", name: "Necklace" },
  nosePins: { slug: "nose-pins", name: "Nose Pins" },
  chains: { slug: "chains", name: "Chains" },
  bangles: { slug: "bangles", name: "Bangles" },
  pendantsAndSets: { slug: "pendants-and-sets", name: "Pendants & Sets" },
  necklacesAndSets: { slug: "necklaces-and-sets", name: "Necklaces & Sets" },
  banglesAndBracelets: { slug: "bangles-and-bracelets", name: "Bangles & Bracelets" },
  mangalsutra: { slug: "mangalsutra", name: "Mangalsutra" },
  anklets: { slug: "anklets", name: "Anklets" },
  maangTikka: { slug: "maang-tikka", name: "Maang Tikka" },
  waistBelts: { slug: "waist-belts", name: "Waist Belts" },
  haathPhool: { slug: "haath-phool", name: "Haath Phool" },
  crowns: { slug: "crowns", name: "Crowns" },
  accessories: { slug: "accessories", name: "Accessories" },
  silverArticles: { slug: "silver-articles", name: "Silver Articles" },
  idols: { slug: "idols", name: "Idols" },
  poojaItems: { slug: "pooja-items", name: "Pooja Items" },
  giftingArticles: { slug: "gifting-articles", name: "Gifting Articles" },
  silverArtifacts: { slug: "silver-artifacts", name: "Silver Artifacts" },
  goldGiftArtifacts: { slug: "gold-gift-artifacts", name: "Gold Gift Artifacts" },
  silverCoins: { slug: "silver-coins", name: "Silver Coins" },
  goldCoins: { slug: "gold-coins", name: "Gold Coins" },
} satisfies Record<string, CatalogueSubcategory>;

export const catalogueMainCategories: readonly CatalogueMainCategory[] = [
  {
    slug: "gold",
    name: "Gold",
    subcategories: [
      subcategories.rings,
      subcategories.earrings,
      subcategories.bracelets,
      subcategories.necklace,
      subcategories.nosePins,
      subcategories.chains,
      subcategories.bangles,
      subcategories.pendantsAndSets,
      subcategories.necklacesAndSets,
      subcategories.banglesAndBracelets,
      subcategories.mangalsutra,
      subcategories.anklets,
      subcategories.maangTikka,
      subcategories.waistBelts,
      subcategories.haathPhool,
      subcategories.crowns,
      subcategories.accessories,
    ],
  },
  {
    slug: "diamond",
    name: "Diamond",
    subcategories: [
      subcategories.rings,
      subcategories.earrings,
      subcategories.bracelets,
      subcategories.necklace,
      subcategories.bangles,
    ],
  },
  {
    slug: "silver",
    name: "Silver",
    subcategories: [
      subcategories.rings,
      subcategories.earrings,
      subcategories.bracelets,
      subcategories.necklace,
      subcategories.nosePins,
      subcategories.chains,
      subcategories.bangles,
      subcategories.pendantsAndSets,
      subcategories.necklacesAndSets,
      subcategories.banglesAndBracelets,
      subcategories.anklets,
      subcategories.silverArticles,
      subcategories.idols,
      subcategories.poojaItems,
      subcategories.giftingArticles,
    ],
  },
  {
    slug: "gemstone",
    name: "Gemstone",
    // Awaiting client confirmation of the source labels and their meanings.
    subcategories: [],
  },
  {
    slug: "artifacts",
    name: "Artifacts",
    subcategories: [subcategories.silverArtifacts, subcategories.goldGiftArtifacts],
  },
  {
    slug: "coins",
    name: "Coins",
    subcategories: [subcategories.silverCoins, subcategories.goldCoins],
  },
];

export function getCatalogueSubcategories(
  mainCategory: CatalogueMainCategorySlug | "all",
): readonly CatalogueSubcategory[] {
  if (mainCategory === "all") return [];

  return catalogueMainCategories.find((category) => category.slug === mainCategory)?.subcategories ?? [];
}

// The homepage's four featured entries are retained as samples. The extra
// entries make category filtering and sorting useful in this demo catalogue.
export const demoProducts: readonly CatalogueProduct[] = [
  {
    slug: "the-noor-necklace",
    name: "The Noor Necklace",
    category: "necklaces",
    image: jewelleryCategories[0].image,
    price: null,
    priceVisibility: "on-request",
    isDemo: true,
  },
  {
    slug: "petal-diamond-studs",
    name: "Petal Diamond Studs",
    category: "earrings",
    image: jewelleryCategories[1].image,
    price: null,
    priceVisibility: "on-request",
    isDemo: true,
  },
  {
    slug: "the-heirloom-ring",
    name: "The Heirloom Ring",
    category: "rings",
    image: jewelleryCategories[2].image,
    price: null,
    priceVisibility: "on-request",
    isDemo: true,
  },
  {
    slug: "aarohi-bangles",
    name: "Aarohi Bangles",
    category: "bangles",
    image: jewelleryCategories[3].image,
    price: null,
    priceVisibility: "on-request",
    isDemo: true,
  },
  {
    slug: "gulmohar-pendant",
    name: "Gulmohar Pendant",
    category: "necklaces",
    image: jewelleryCategories[0].image,
    price: null,
    priceVisibility: "on-request",
    isDemo: true,
  },
  {
    slug: "asha-drop-earrings",
    name: "Asha Drop Earrings",
    category: "earrings",
    image: jewelleryCategories[1].image,
    price: null,
    priceVisibility: "on-request",
    isDemo: true,
  },
  {
    slug: "mira-stack-ring",
    name: "Mira Stack Ring",
    category: "rings",
    image: jewelleryCategories[2].image,
    price: null,
    priceVisibility: "on-request",
    isDemo: true,
  },
  {
    slug: "nitya-kada-bangles",
    name: "Nitya Kada Bangles",
    category: "bangles",
    image: jewelleryCategories[3].image,
    price: null,
    priceVisibility: "on-request",
    isDemo: true,
  },
];

export const catalogueDataStatus: "demo" | "mixed" | "client" = demoProducts.every((product) => product.isDemo)
  ? "demo"
  : demoProducts.some((product) => product.isDemo)
    ? "mixed"
    : "client";

export function getCategoryName(slug: JewelleryCategorySlug): string {
  return jewelleryCategories.find((category) => category.slug === slug)?.name ?? "Jewellery";
}
