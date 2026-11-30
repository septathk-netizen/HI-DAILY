import { WHATSAPP_NUMBER } from "./config";

export function buildWhatsappUrl(order) {
  const message = [
    "Halo Hi Daily, saya mau sewa " +
      order.productName +
      " (" +
      order.priceLabel +
      "/hari).",
    "",
    "Nama Pemesan: " + (order.name || "-"),
    "Ucapan: " + (order.wishes || "-"),
    "Alamat Pengiriman: " + (order.address || "-"),
    "Catatan Tambahan: " + (order.notes || "-"),
    "Tanggal: " + (order.date || "-"),
    "Jam: " + (order.time || "-"),
  ].join("\n");

  return (
    "https://wa.me/" +
    WHATSAPP_NUMBER +
    "?text=" +
    encodeURIComponent(message)
  );
}
