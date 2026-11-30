"use client";

import { CATEGORIES } from "@/data/products";
import styles from "./CategoryChips.module.css";

export default function CategoryChips({ active, onChange }) {
  return (
    <nav className={styles.chips} aria-label="Kategori produk">
      {CATEGORIES.map((category) => (
        <button
          key={category}
          type="button"
          className={`${styles.chip} ${active === category ? styles.active : ""}`}
          aria-pressed={active === category}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </nav>
  );
}
