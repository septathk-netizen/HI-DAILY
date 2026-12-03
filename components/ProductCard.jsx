"use client";

import Image from "next/image";
import { ChatIcon } from "./Icons";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product, onOrder }) {
  return (
    <article className={styles.card}>
      <div className={styles.visual}>
        <Image
          className={styles.photoBackground}
          src={product.image}
          alt=""
          aria-hidden="true"
          width={146}
          height={92}
          sizes="146px"
          loading="lazy"
        />
        <Image
          className={styles.photo}
          src={product.image}
          alt={`${product.name} — ${product.category}, sewa Hi Daily Metro Lampung`}
          width={74}
          height={84}
          sizes="74px"
        />
      </div>

      <div className={styles.infoRow}>
        <h2 className={styles.title}>{product.name}</h2>

        <div className={styles.priceRow}>
          <span className={styles.price}>{product.priceLabel}</span>
          <span className={styles.perDay}>/hari</span>
        </div>
      </div>

      <button
        type="button"
        className={styles.orderButton}
        onClick={() => onOrder(product)}
        aria-label={`Pesan ${product.name} via WhatsApp`}
      >
        <ChatIcon />
        <span>Pesan WA</span>
      </button>
    </article>
  );
}
