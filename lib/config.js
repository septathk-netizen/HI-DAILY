// Nomor WhatsApp Hi Daily: 0895-2867-3995
// wa.me membutuhkan kode negara tanpa "+" dan tanpa tanda hubung/spasi.
export const WHATSAPP_NUMBER = "6289528673995";
export const WHATSAPP_DISPLAY = "0895-2867-3995";
export const WHATSAPP_INTERNATIONAL = `+${WHATSAPP_NUMBER}`;

// URL publik website. Set NEXT_PUBLIC_SITE_URL di hosting ke domain asli
// sebelum deploy supaya canonical, sitemap, dan OG image tidak salah alamat.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://hi-daily.example.com"
).replace(/\/+$/, "");

export const SITE_NAME = "Hi Daily";
export const SITE_DESCRIPTION =
  "Sewa papan akrilik, flower box, dan dekorasi acara estetik di Metro, Lampung. Pesan langsung via WhatsApp — siap kirim kapan saja.";

// Lokasi layanan. Plus Code dipakai sebagai alamat lengkap supaya NAP di
// Google Business Profile, footer, dan schema.org identik.
export const PLUS_CODE = "V7CX+PPJ";
export const BUSINESS_ADDRESS = "V7CX+PPJ, Metro, Kota Metro, Lampung";
export const GOOGLE_MAPS_QUERY = `${BUSINESS_ADDRESS}, Indonesia`;
export const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(GOOGLE_MAPS_QUERY);
