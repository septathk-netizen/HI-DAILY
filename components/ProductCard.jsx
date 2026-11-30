"use client";

import Image from "next/image";
import { ChatIcon, HeartIcon } from "./Icons";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product, liked, onToggleLike, onOrder }) {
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

      <h2 className={styles.title}>{product.name}</h2>

      <button
        type="button"
        className={styles.orderButton}
        onClick={() => onOrder(product)}
        aria-label={`Pesan ${product.name} via WhatsApp`}
      >
        <ChatIcon />
        <span>Pesan WA</span>
      </button>

      <div className={styles.priceRow}>
        <span className={styles.price}>{product.priceLabel}</span>
        <span className={styles.perDay}>/hari</span>
      </div>

      <button
        type="button"
        className={styles.likeButton}
        aria-label={`Suka ${product.name}`}
        aria-pressed={liked}
        onClick={() => onToggleLike(product.id)}
      >
        <HeartIcon filled={liked} size={11} />
      </button>
    </article>
  );
}
