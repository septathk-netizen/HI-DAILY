// ============================================================
// DATA PRODUK HI DAILY
// ============================================================
// Cara edit:
// 1. Tambah produk baru: copy satu object {...}, lalu ubah isinya.
// 2. id        : unik, huruf kecil, pakai tanda "-" (contoh: "papan-wisuda-1")
// 3. name      : nama yang tampil di website
// 4. price     : angka saja, tanpa titik/koma (contoh: 80000)
// 5. priceLabel: teks harga yang tampil (contoh: "Rp 80rb")
// 6. category  : harus sama persis dengan salah satu nama kategori di bawah
// 7. likes     : angka like awal
// 8. image     : path gambar di folder public/images/products/
//               contoh: "/images/products/nama-file.jpeg"
// 9. createdAt : tanggal format "YYYY-MM-DD" (untuk urutan "Terbaru")
//
// Simpan gambar produk di: public/images/products/
// ============================================================

export const CATEGORIES = [
  "Semua",
  "Papan Akrilik",
  "Flower Box",
  "Buket Bunga Balon",
  "Lollipop Bucket",
];

export const SORT_OPTIONS = [
  { id: "likes", label: "Paling banyak like" },
  { id: "cheap", label: "Paling murah" },
  { id: "expensive", label: "Paling mahal" },
  { id: "newest", label: "Terbaru" },
];

// ------------------------------------------------------------
// PAPAN AKRILIK
// ------------------------------------------------------------
const PAPAN_AKRILIK = [
  {
    id: "papan-wedding",
    name: "Papan Wedding",
    price: 80000,
    priceLabel: "Rp 80rb",
    category: "Papan Akrilik",
    likes: 24,
    image: "/images/products/papan-wedding.jpeg",
    createdAt: "2026-11-01",
  },
  {
    id: "Blue Wave",
    name: "Blue Wave",
    price: 60000,
    priceLabel: "Rp 60rb",
    category: "Papan Akrilik",
    likes: 18,
    image: "/images/products/biru-boy.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "Minimalis",
    name: "Minimalis",
    price: 75000,
    priceLabel: "Rp 75rb",
    category: "Papan Akrilik",
    likes: 18,
    image: "/images/products/minimalis-75.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "Sun Miror",
    name: "Sun Miror",
    price: 70000,
    priceLabel: "Rp 70rb",
    category: "Papan Akrilik",
    likes: 18,
    image: "/images/products/sun_miror-70.jpeg",
    createdAt: "2026-11-10",
  },
  // Tambah produk Papan Akrilik di sini:
  // {
  //   id: "papan-akrilik-baru",
  //   name: "Nama Produk",
  //   price: 75000,
  //   priceLabel: "Rp 75rb",
  //   category: "Papan Akrilik",
  //   likes: 0,
  //   image: "/images/products/nama-file.jpeg",
  //   createdAt: "2026-12-01",
  // },
];

// ------------------------------------------------------------
// FLOWER BOX
// ------------------------------------------------------------
const FLOWER_BOX = [
  {
    id: "read-hard",
    name: "Read Hard",
    price: 120000,
    priceLabel: "Rp 120rb",
    category: "Flower Box",
    likes: 31,
    image: "/images/products/read-hard.jpeg",
    createdAt: "2026-11-20",
  },
  // Tambah produk Flower Box di sini:
  // {
  //   id: "flower-box-baru",
  //   name: "Nama Produk",
  //   price: 100000,
  //   priceLabel: "Rp 100rb",
  //   category: "Flower Box",
  //   likes: 0,
  //   image: "/images/products/nama-file.jpeg",
  //   createdAt: "2026-12-01",
  // },
];

// ------------------------------------------------------------
// BUKET BUNGA BALON
// ------------------------------------------------------------
const BUKET_BUNGA_BALON = [
    {
    id: "TES",
    name: "TES",
    price: 60000,
    priceLabel: "Rp 600rb",
    category: "Buket Bunga Balon",
    likes: 12,
    image: "/images/products/bucket.jpeg",
    createdAt: "2026-10-28",
  },

  // Tambah produk Buket Bunga Balon di sini:
  // {
  //   id: "buket-balon-baru",
  //   name: "Nama Produk",
  //   price: 85000,
  //   priceLabel: "Rp 85rb",
  //   category: "Buket Bunga Balon",
  //   likes: 0,
  //   image: "/images/products/nama-file.jpeg",
  //   createdAt: "2026-12-01",
  // },
];

// ------------------------------------------------------------
// LOLLIPOP BUCKET
// ------------------------------------------------------------
const LOLLIPOP_BUCKET = [
  {
    id: "Cloud",
    name: "Cloud",
    price: 60000,
    priceLabel: "Rp 60rb",
    category: "Lollipop Bucket",
    likes: 12,
    image: "/images/products/kasianto.jpeg",
    createdAt: "2026-10-28",
  },
  // Tambah produk Lollipop Bucket di sini:
  // {
  //   id: "lollipop-bucket-baru",
  //   name: "Nama Produk",
  //   price: 65000,
  //   priceLabel: "Rp 65rb",
  //   category: "Lollipop Bucket",
  //   likes: 0,
  //   image: "/images/products/nama-file.jpeg",
  //   createdAt: "2026-12-01",
  // },
];

// Jangan ubah bagian ini — otomatis menggabungkan semua kategori.
export const PRODUCTS = [
  ...PAPAN_AKRILIK,
  ...FLOWER_BOX,
  ...BUKET_BUNGA_BALON,
  ...LOLLIPOP_BUCKET,
];
