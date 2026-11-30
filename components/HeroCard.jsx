import { GOOGLE_MAPS_URL } from "@/lib/config";
import styles from "./HeroCard.module.css";

export default function HeroCard() {
  return (
    <section className={styles.hero} aria-label="Sewa papan akrilik Hi Daily">
      <span className={styles.glowOne} />
      <span className={styles.glowTwo} />

      <div className={styles.pill}>
        <span>Sewa AKRILIK</span>
      </div>

      <h1 className={styles.headline}>
        Papan akrilik
        <br />
        untuk momenmu.
      </h1>

      <p className={styles.sub}>
        Sewa papan estetik, siap kirim
        <br />
        kapan saja di Metro, Lampung.
      </p>

      <a
        className={styles.map}
        href={GOOGLE_MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Buka lokasi layanan Hi Daily di Google Maps: Metro, Lampung"
        title="Lihat lokasi di Google Maps"
      >
        <span className={`${styles.mapBlock} ${styles.blockOne}`} />
        <span className={`${styles.mapBlock} ${styles.blockTwo}`} />
        <span className={`${styles.park}`} />
        <span className={`${styles.water}`} />
        <span className={`${styles.roadH}`} />
        <span className={`${styles.roadV1}`} />
        <span className={`${styles.roadV2}`} />
        <span className={`${styles.roadDiagonal}`} />
        <span className={styles.pin} />
        <span className={styles.pinCentre} />
        <span className={styles.mapPill}>metro lampung</span>
      </a>
    </section>
  );
}
