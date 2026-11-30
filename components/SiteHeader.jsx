import Image from "next/image";
import styles from "./SiteHeader.module.css";

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <Image
        className={styles.logo}
        src="/images/products/logo.jpeg"
        alt="Logo Hi Daily — sewa papan akrilik Metro Lampung"
        width={36}
        height={36}
        sizes="36px"
        priority
      />
      <span className={styles.brand}>Hi Daily</span>
      <span className={styles.subtitle}>Papan Bunga &amp; Flower Box</span>
    </header>
  );
}
