"use client";

import { useState } from "react";
import {
  catalogueMainCategories,
  getCatalogueSubcategories,
  type CatalogueMainCategorySlug,
  type CatalogueSubcategorySlug,
} from "@/lib/catalogue/products";
import styles from "./catalogue.module.css";

type CategorySelectsProps = {
  mainCategory: CatalogueMainCategorySlug | "all";
  subcategory: CatalogueSubcategorySlug | "all";
};

export default function CategorySelects({ mainCategory, subcategory }: CategorySelectsProps) {
  const [selectedMainCategory, setSelectedMainCategory] = useState(mainCategory);
  const [selectedSubcategory, setSelectedSubcategory] = useState(subcategory);
  const availableSubcategories = getCatalogueSubcategories(selectedMainCategory);

  const subcategoryPrompt = selectedMainCategory === "all"
    ? "Choose a main category first"
    : availableSubcategories.length === 0
      ? "No subcategories available yet"
      : "All subcategories";

  return (
    <>
      <label className={styles.selectField}>
        <span>Main category</span>
        <select
          name="mainCategory"
          value={selectedMainCategory}
          onChange={(event) => {
            setSelectedMainCategory(event.target.value as CatalogueMainCategorySlug | "all");
            setSelectedSubcategory("all");
          }}
        >
          <option value="all">All main categories</option>
          {catalogueMainCategories.map((item) => <option value={item.slug} key={item.slug}>{item.name}</option>)}
        </select>
      </label>

      <label className={styles.selectField}>
        <span>Subcategory</span>
        <select
          name="subcategory"
          value={selectedSubcategory}
          disabled={selectedMainCategory === "all" || availableSubcategories.length === 0}
          onChange={(event) => setSelectedSubcategory(event.target.value as CatalogueSubcategorySlug | "all")}
        >
          <option value="all">{subcategoryPrompt}</option>
          {availableSubcategories.map((item) => <option value={item.slug} key={item.slug}>{item.name}</option>)}
        </select>
      </label>
    </>
  );
}
