"use client";

import { useMemo, useState } from "react";
import CategoryChips from "./CategoryChips";
import SortMenu from "./SortMenu";
import ProductCard from "./ProductCard";
import OrderModal from "./OrderModal";
import { PRODUCTS } from "@/data/products";
import styles from "./ProductGrid.module.css";

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [sort, setSort] = useState("default");
  const [sortOpen, setSortOpen] = useState(false);
  const [liked, setLiked] = useState({});
  const [orderProduct, setOrderProduct] = useState(null);

  const products = useMemo(() => {
    const filtered =
      activeCategory === "Semua"
        ? PRODUCTS
        : PRODUCTS.filter((item) => item.category === activeCategory);

    const sorted = [...filtered];
    if (sort === "likes") sorted.sort((a, b) => b.likes - a.likes);
    if (sort === "cheap") sorted.sort((a, b) => a.price - b.price);
    if (sort === "expensive") sorted.sort((a, b) => b.price - a.price);
    if (sort === "newest")
      sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    // "default" keeps the exact order from the FigCraft artboard.
    return sorted;
  }, [activeCategory, sort]);

  const toggleLike = (id) => {
    setLiked((current) => ({ ...current, [id]: !current[id] }));
  };

  return (
    <section className={styles.section} aria-label="Katalog produk sewa">
      <CategoryChips active={activeCategory} onChange={setActiveCategory} />

      <SortMenu
        open={sortOpen}
        onToggle={() => setSortOpen((current) => !current)}
        selected={sort}
        onSelect={(value) => {
          setSort(value);
          setSortOpen(false);
        }}
      />

      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            liked={Boolean(liked[product.id])}
            onToggleLike={toggleLike}
            onOrder={setOrderProduct}
          />
        ))}
      </div>

      {products.length === 0 && (
        <p className={styles.empty}>Belum ada produk di kategori ini.</p>
      )}

      {orderProduct && (
        <OrderModal
          product={orderProduct}
          onClose={() => setOrderProduct(null)}
        />
      )}
    </section>
  );
}
