import {
  BUSINESS_ADDRESS,
  GOOGLE_MAPS_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER,
} from "@/lib/config";
import styles from "./SeoContent.module.css";

const FAQS = [
  {
    question: "Berapa harga sewa papan akrilik di Metro Lampung?",
    answer:
      "Sewa papan akrilik mulai Rp60.000 per hari. Harga final menyesuaikan desain, ukuran, dan durasi sewa — silakan konfirmasi via WhatsApp.",
  },
  {
    question: "Apakah Hi Daily kirim ke seluruh area Metro, Lampung?",
    answer:
      "Ya. Hi Daily melayani pengiriman di area Metro, Lampung. Cantumkan alamat lengkap di form pemesanan agar kami bisa konfirmasi ongkir dan jadwal kirim.",
  },
  {
    question: "Produk apa saja yang bisa disewa?",
    answer:
      "Kami menyediakan papan akrilik, flower box, buket bunga balon, dan lollipop bucket untuk wedding, ulang tahun, dan acara lainnya.",
  },
  {
    question: "Bagaimana cara memesan di Hi Daily?",
    answer:
      "Pilih produk di katalog, isi nama pemesan, ucapan, alamat, tanggal, dan jam, lalu tekan tombol Kirim via WhatsApp. Pesananmu akan langsung masuk ke chat kami.",
  },
  {
    question: "Bagaimana cara mengecek ketersediaan tanggal?",
    answer:
      "Kirim tanggal dan jam acara via WhatsApp. Tim Hi Daily akan memastikan ketersediaan sebelum konfirmasi pembayaran.",
  },
];

export default function SeoContent() {
  return (
    <section className={styles.section} aria-label="Informasi layanan Hi Daily">
      <h2 className={styles.heading}>Sewa dekorasi acara di Metro, Lampung</h2>
      <p className={styles.lead}>
        Hi Daily melayani sewa papan akrilik, flower box, dan dekorasi acara
        estetik untuk wedding, ulang tahun, dan momen spesial lainnya di Metro,
        Lampung.
      </p>

      <div className={styles.faq}>
        {FAQS.map(({ question, answer }) => (
          <details key={question} className={styles.item}>
            <summary className={styles.question}>{question}</summary>
            <p className={styles.answer}>{answer}</p>
          </details>
        ))}
      </div>

      <address className={styles.footer}>
        <strong>Hi Daily</strong> — sewa papan akrilik &amp; flower box di Metro,
        Lampung.
        <br />
        Telepon / WhatsApp:{" "}
        <a href={`https://wa.me/${WHATSAPP_NUMBER}`} rel="noopener noreferrer">
          {WHATSAPP_DISPLAY}
        </a>
        <br />
        Alamat:{" "}
        <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">
          {BUSINESS_ADDRESS}
        </a>
      </address>
    </section>
  );
}
