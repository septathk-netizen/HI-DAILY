"use client";

import { SORT_OPTIONS } from "@/data/products";
import { SortIcon, SortOptionIcon } from "./Icons";
import styles from "./SortMenu.module.css";

export default function SortMenu({ open, onToggle, selected, onSelect }) {
  return (
    <>
      <button
        type="button"
        className={styles.button}
        aria-expanded={open}
        aria-label="Urutkan produk"
        onClick={onToggle}
      >
        <SortIcon />
        <span>Urutkan</span>
      </button>

      {open && (
        <div className={styles.menu} role="group" aria-label="Pilihan urutan">
          {SORT_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`${styles.option} ${
                selected === option.id ? styles.selected : ""
              }`}
              aria-pressed={selected === option.id}
              onClick={() => onSelect(option.id)}
            >
              <span className={styles.optionIcon}>
                <SortOptionIcon id={option.id} />
              </span>
              <span>{option.label}</span>
            </button>
          ))}
        </div>
      )}
    </>
  );
}
