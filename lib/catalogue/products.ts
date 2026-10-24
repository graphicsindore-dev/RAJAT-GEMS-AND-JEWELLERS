export type JewelleryCategorySlug = "necklaces" | "earrings" | "rings" | "bangles";

export type JewelleryCategory = Readonly<{
  slug: JewelleryCategorySlug;
  name: string;
  note: string;
  image: string;
}>;

export type CatalogueProduct = Readonly<{
  slug: string;
  name: string;
  category: JewelleryCategorySlug;
  image: string;
  price: null;
  isDemo: true;
}>;

export const catalogueDataStatus = "demo" as const;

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

// The homepage's four featured entries are retained as samples. The extra
// entries make category filtering and sorting useful in this demo catalogue.
export const demoProducts: readonly CatalogueProduct[] = [
  {
    slug: "the-noor-necklace",
    name: "The Noor Necklace",
    category: "necklaces",
    image: jewelleryCategories[0].image,
    price: null,
    isDemo: true,
  },
  {
    slug: "petal-diamond-studs",
    name: "Petal Diamond Studs",
    category: "earrings",
    image: jewelleryCategories[1].image,
    price: null,
    isDemo: true,
  },
  {
    slug: "the-heirloom-ring",
    name: "The Heirloom Ring",
    category: "rings",
    image: jewelleryCategories[2].image,
    price: null,
    isDemo: true,
  },
  {
    slug: "aarohi-bangles",
    name: "Aarohi Bangles",
    category: "bangles",
    image: jewelleryCategories[3].image,
    price: null,
    isDemo: true,
  },
  {
    slug: "gulmohar-pendant",
    name: "Gulmohar Pendant",
    category: "necklaces",
    image: jewelleryCategories[0].image,
    price: null,
    isDemo: true,
  },
  {
    slug: "asha-drop-earrings",
    name: "Asha Drop Earrings",
    category: "earrings",
    image: jewelleryCategories[1].image,
    price: null,
    isDemo: true,
  },
  {
    slug: "mira-stack-ring",
    name: "Mira Stack Ring",
    category: "rings",
    image: jewelleryCategories[2].image,
    price: null,
    isDemo: true,
  },
  {
    slug: "nitya-kada-bangles",
    name: "Nitya Kada Bangles",
    category: "bangles",
    image: jewelleryCategories[3].image,
    price: null,
    isDemo: true,
  },
];

export function getCategoryName(slug: JewelleryCategorySlug): string {
  return jewelleryCategories.find((category) => category.slug === slug)?.name ?? "Jewellery";
}
