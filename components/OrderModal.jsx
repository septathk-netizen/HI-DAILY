"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CloseIcon } from "./Icons";
import DatePicker from "./DatePicker";
import { buildWhatsappUrl } from "@/lib/whatsapp";
import styles from "./OrderModal.module.css";

const EMPTY_FORM = {
  name: "",
  wishes: "",
  address: "",
  notes: "",
  date: "",
  time: "",
};

export default function OrderModal({ product, onClose }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [dateOpen, setDateOpen] = useState(false);
  const modalRef = useRef(null);
  const firstInputRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousScrollY = window.scrollY;
    const modalTop = modalRef.current
      ? modalRef.current.getBoundingClientRect().top + window.scrollY
      : previousScrollY;

    // Keep the modal in view when the scaled artboard is taller than the screen.
    window.scrollTo(0, modalTop);
    document.body.style.overflow = "hidden";
    firstInputRef.current?.focus({ preventScroll: true });

    return () => {
      document.body.style.overflow = previousOverflow;
      window.scrollTo(0, previousScrollY);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      if (dateOpen) setDateOpen(false);
      else onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, dateOpen]);

  const update = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
  };

  const submit = (event) => {
    event.preventDefault();
    const url = buildWhatsappUrl({
      productName: product.name,
      priceLabel: product.priceLabel,
      ...form,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className={styles.backdrop} onMouseDown={onClose}>
      <section
        ref={modalRef}
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <span className={styles.handle} />
        <button
          type="button"
          className={styles.close}
          aria-label="Tutup form pemesanan"
          onClick={onClose}
        >
          <CloseIcon />
        </button>

        <h2 id="order-title" className={styles.title}>
          Pesan {product.category}
        </h2>
        <p className={styles.subtitle}>Isi detail pemesanan di bawah ini</p>

        <div className={styles.summary}>
          <Image
            className={styles.summaryPhoto}
            src={product.image}
            alt={`${product.name} — ${product.category}, sewa Hi Daily Metro Lampung`}
            width={52}
            height={56}
            sizes="52px"
          />
          <span className={styles.summaryName}>{product.name}</span>
          <span className={styles.summaryPrice}>
            {product.priceLabel} / hari
          </span>
          <span className={styles.summaryNote}>+ Foto produk</span>
        </div>

        <form onSubmit={submit}>
          <label className={styles.label} htmlFor="order-name">
            Nama Pemesan :
          </label>
          <input
            ref={firstInputRef}
            id="order-name"
            className={`${styles.input} ${styles.inputShort}`}
            value={form.name}
            onChange={update("name")}
            required
          />

          <label className={styles.label} htmlFor="order-wishes" style={{ top: 187 }}>
            Ucapan :
          </label>
          <textarea
            id="order-wishes"
            className={`${styles.input} ${styles.inputArea}`}
            style={{ top: 202 }}
            value={form.wishes}
            onChange={update("wishes")}
          />

          <div className={styles.dateRow}>
            <label className={styles.miniLabel} htmlFor="order-date" style={{ left: 10 }}>
              Tanggal
            </label>
            <DatePicker
              value={form.date}
              open={dateOpen}
              onOpenChange={setDateOpen}
              onChange={(date) =>
                setForm((current) => ({ ...current, date }))
              }
            />

            <label className={styles.miniLabel} htmlFor="order-time" style={{ left: 150 }}>
              Jam
            </label>
            <div className={styles.miniInput} style={{ left: 150, justifyContent: "center" }}>
              <input
                id="order-time"
                type="text"
                inputMode="numeric"
                className={`${styles.miniField} ${styles.timeField}`}
                placeholder="12.00 siang"
                value={form.time}
                onChange={update("time")}
                required
              />
            </div>
          </div>

          <label className={styles.label} htmlFor="order-address" style={{ top: 308 }}>
            Alamat Pengiriman :
          </label>
          <input
            id="order-address"
            className={`${styles.input} ${styles.inputArea}`}
            style={{ top: 323 }}
            value={form.address}
            onChange={update("address")}
            required
          />

          <label className={styles.label} htmlFor="order-notes" style={{ top: 373 }}>
            Catatan Tambahan : (jika ada)
          </label>
          <input
            id="order-notes"
            className={`${styles.input} ${styles.inputArea}`}
            style={{ top: 388 }}
            value={form.notes}
            onChange={update("notes")}
          />

          <button type="button" className={styles.submit} onClick={submit}>
            Kirim via WhatsApp
          </button>
          <p className={styles.footnote}>Pesan akan dibuka di WhatsApp</p>
        </form>
      </section>
    </div>
  );
}
