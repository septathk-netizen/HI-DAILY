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
// 7. image     : path gambar di folder public/images/products/
//               contoh: "/images/products/nama-file.jpeg"
// 8. createdAt : tanggal format "YYYY-MM-DD" (untuk urutan "Terbaru")
//
// Simpan gambar produk di: public/images/products/
// ============================================================

export const CATEGORIES = [
  "Semua",
  "Papan Akrilik",
  "Flow Box",
  "Snack Pouch",
];

export const SORT_OPTIONS = [
  { id: "cheap", label: "Paling murah" },
  { id: "expensive", label: "Paling mahal" },
  { id: "newest", label: "Terbaru" },
];

// ------------------------------------------------------------
// PAPAN AKRILIK
// ------------------------------------------------------------
const PAPAN_AKRILIK = [
  {
    id: "Blue Wave",
    name: "Blue Wave",
    price: 60000,
    priceLabel: "Rp 60rb",
    category: "Papan Akrilik",
    image: "/images/products/blue-wave-60k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "Minimalis",
    name: "Minimalis",
    price: 75000,
    priceLabel: "Rp 75rb",
    category: "Papan Akrilik",
    image: "/images/products/minimalis-75k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "Sun Miror",
    name: "Sun Miror",
    price: 70000,
    priceLabel: "Rp 70rb",
    category: "Papan Akrilik",
    image: "/images/products/sun_miror-70.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: " Arch",
    name: "Arch",
    price: 50000,
    priceLabel: "Rp 50rb",
    category: "Papan Akrilik",
    image: "/images/products/arch_50k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: " arch marble",
    name: "arch marble",
    price: 50000,
    priceLabel: "Rp 50rb",
    category: "Papan Akrilik",
    image: "/images/products/arch_marble_50k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: " arch blue",
    name: "arch blue",
    price: 50000,
    priceLabel: "Rp 50rb",
    category: "Papan Akrilik",
    image: "/images/products/arch-blue_50k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  arch pink",
    name: "arch pink",
    price: 50000,
    priceLabel: "Rp 50rb",
    category: "Papan Akrilik",
    image: "/images/products/arch-pink_50k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  bloom leaf",
    name: "bloom leaf",
    price: 75000,
    priceLabel: "Rp 75rb",
    category: "Papan Akrilik",
    image: "/images/products/bloom-leaf-75k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Blossom",
    name: "Blossom",
    price: 75000,
    priceLabel: "Rp 75rb",
    category: "Papan Akrilik",
    image: "/images/products/blossom-75k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Blue Candy",
    name: "Blue Candy",
    price: 60000,
    priceLabel: "Rp 60rb",
    category: "Papan Akrilik",
    image: "/images/products/blue-candy-60k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Buterfly Noir",
    name: "Buterfly Noir",
    price: 50000,
    priceLabel: "Rp 50rb",
    category: "Papan Akrilik",
    image: "/images/products/buterfly-noir_50k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Cloud",
    name: "Cloud",
    price: 60000,
    priceLabel: "Rp 60rb",
    category: "Papan Akrilik",
    image: "/images/products/cloud-60k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Daun",
    name: "Daun",
    price: 60000,
    priceLabel: "Rp 60rb",
    category: "Papan Akrilik",
    image: "/images/products/daun-60k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Daun Pink",
    name: "Daun Pink",
    price: 60000,
    priceLabel: "Rp 60rb",
    category: "Papan Akrilik",
    image: "/images/products/daun-pink-60k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Kubah",
    name: "Kubah",
    price: 50000,
    priceLabel: "Rp 50rb",
    category: "Papan Akrilik",
    image: "/images/products/kubah-50k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Minnie Mouse",
    name: "Minnie Mouse",
    price: 60000,
    priceLabel: "Rp 60rb",
    category: "Papan Akrilik",
    image: "/images/products/minnie-mouse-60k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: " Pink Butterfly ",
    name: "Pink Butterfly",
    price: 60000,
    priceLabel: "Rp 60rb",
    category: "Papan Akrilik",
    image: "/images/products/pink-butterfly-60k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Red Butterfly ",
    name: "Red Butterfly",
    price: 60000,
    priceLabel: "Rp 60rb",
    category: "Papan Akrilik",
    image: "/images/products/red-butterfly-60k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Red Pear ",
    name: "Red Pear",
    price: 50000,
    priceLabel: "Rp 50rb",
    category: "Papan Akrilik",
    image: "/images/products/red-pear-50k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Red wavy ",
    name: "Red wavy",
    price: 50000,
    priceLabel: "Rp 50rb",
    category: "Papan Akrilik",
    image: "/images/products/red-wavy_50k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Round ",
    name: "Round",
    price: 50000,
    priceLabel: "Rp 50rb",
    category: "Papan Akrilik",
    image: "/images/products/round_50k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Round Marble ",
    name: "Round Marble",
    price: 60000,
    priceLabel: "Rp 60rb",
    category: "Papan Akrilik",
    image: "/images/products/round-marble-60k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Signature ",
    name: "Signature",
    price: 50000,
    priceLabel: "Rp 50rb",
    category: "Papan Akrilik",
    image: "/images/products/signature_50k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Sun Miror ",
    name: "Sun Miror",
    price: 70000,
    priceLabel: "Rp 70rb",
    category: "Papan Akrilik",
    image: "/images/products/sun_miror-70.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  yellow wave ",
    name: "yellow wave",
    price: 50000,
    priceLabel: "Rp 50rb",
    category: "Papan Akrilik",
    image: "/images/products/yellow-wave-50k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Standing Bucket ",
    name: "Standing Bucket",
    price: 120000,
    priceLabel: "Rp 120rb",
    category: "Papan Akrilik",
    image: "/images/products/Standing-Bucket-120k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Standing Bucket 2 ",
    name: "Standing Bucket 2",
    price: 125000,
    priceLabel: "Rp 125rb",
    category: "Papan Akrilik",
    image: "/images/products/Standing-Bucket2-125k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Standing Bucket 3 ",
    name: "Standing Bucket 3",
    price: 80000,
    priceLabel: "Rp 80rb",
    category: "Papan Akrilik",
    image: "/images/products/Standing-Bucket3-80k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Daun Mirror ",
    name: "Daun Mirror",
    price: 65000,
    priceLabel: "Rp 65rb",
    category: "Papan Akrilik",
    image: "/images/products/Daun-Miror-65k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Miror sign ",
    name: "Miror sign",
    price: 70000,
    priceLabel: "Rp 70rb",
    category: "Papan Akrilik",
    image: "/images/products/Miror-sign-70k.jpeg",
    createdAt: "2026-11-10",
  },
  {
    id: "  Daisy Arch ",
    name: "Daisy Arch",
    price: 50000,
    priceLabel: "Rp 50rb",
    category: "Papan Akrilik",
    image: "/images/products/Daisy-Arch-50k.jpeg",
    createdAt: "2026-11-10",
  },
  // Tambah produk Papan Akrilik di sini:
  // {
  //   id: "papan-akrilik-baru",
  //   name: "Nama Produk",
  //   price: 75000,
  //   priceLabel: "Rp 75rb",
  //   category: "Papan Akrilik",
  //   image: "/images/products/nama-file.jpeg",
  //   createdAt: "2026-12-01",
  // },
];

// ------------------------------------------------------------
// FLOWER BOX
// ------------------------------------------------------------
const FLOWER_BOX = [
  {
    id: "  Crystal Bloom",
    name: "Crystal Bloom  ",
    price: 135000,
    priceLabel: "Rp 135rb",
    category: "Flow Box",
    image: "/images/flower-box/Crystal-bloom-135k.jpeg",
    createdAt: "2026-11-20",
  },
  {
    id: "  Flowbox Kecil",
    name: "Flowbox Kecil  ",
    price: 40000,
    priceLabel: "Rp 40rb",
    category: "Flow Box",
    image: "/images/flower-box/Flowbox-Kecil-40k.jpeg",
    createdAt: "2026-11-20",
  },
  {
    id: "  Flowbox ",
    name: "Flowbox   ",
    price: 110000,
    priceLabel: "Rp 110rb",
    category: "Flow Box",
    image: "/images/flower-box/flowerbox-110k.jpeg",
    createdAt: "2026-11-20",
  },
  {
    id: "  Flowbox Besar ",
    name: "Flowbox Besar   ",
    price: 100000,
    priceLabel: "Rp 100rb",
    category: "Flow Box",
    image: "/images/flower-box/Flowerbox-Besar-100k.jpeg",
    createdAt: "2026-11-20",
  },
  {
    id: "  Flowbox Sedang ",
    name: "Flowbox Sedang   ",
    price: 80000,
    priceLabel: "Rp 80rb",
    category: "Flow Box",
    image: "/images/flower-box/Flowerbox-Sedang-80k.jpeg",
    createdAt: "2026-11-20",
  },
  {
    id: "  Kipas Hias ",
    name: "Kipas Hias   ",
    price: 20000,
    priceLabel: "Rp 20rb",
    category: "Flow Box",
    image: "/images/flower-box/Kipas-Hias-20.jpeg",
    createdAt: "2026-11-20",
  },
  {
    id: "  Mini Convex ",
    name: "Mini Convex   ",
    price: 65000,
    priceLabel: "Rp 65rb",
    category: "Flow Box",
    image: "/images/flower-box/Mini-Convex-65k.jpeg",
    createdAt: "2026-11-20",
  },
  {
    id: "  Papan Bunga Mini ",
    name: "Papan Bunga Mini   ",
    price: 80000,
    priceLabel: "Rp 80rb",
    category: "Flow Box",
    image: "/images/flower-box/Papan_Bunga-Mini-80k.jpeg",
    createdAt: "2026-11-20",
  },
  {
    id: "  Vas floral ",
    name: "Vas floral   ",
    price: 120000,
    priceLabel: "Rp 120rb",
    category: "Flow Box",
    image: "/images/flower-box/Vas-floral-120k.jpeg",
    createdAt: "2026-11-20",
  },
  {
    id: "  Flora Matcha Berry ",
    name: "Flora Matcha Berry   ",
    price: 20000,
    priceLabel: "Rp 20rb",
    category: "Flow Box",
    image: "/images/flower-box/Flora-matcha-Berry-20k.jpeg",
    createdAt: "2026-11-20",
  },
  {
    id: "  Floral umberlla Tumbelina ",
    name: "Floral umberlla Tumbelina   ",
    price: 25000,
    priceLabel: "Rp 25rb",
    category: "Flow Box",
    image: "/images/flower-box/Floral-umberlla-Tumbelina-25k.jpeg",
    createdAt: "2026-11-20",
  },
  // Tambah produk Flower Box di sini:
  // {
  //   id: "flower-box-baru",
  //   name: "Nama Produk",
  //   price: 100000,
  //   priceLabel: "Rp 100rb",
  //   category: "Flower Box",
  //   image: "/images/products/nama-file.jpeg",
  //   createdAt: "2026-12-01",
  // },
];

// ------------------------------------------------------------
// BUKET BUNGA BALON
// ------------------------------------------------------------
const BUKET_BUNGA_BALON = [

  // Tambah produk Buket Bunga Balon di sini:
  // {
  //   id: "buket-balon-baru",
  //   name: "Nama Produk",
  //   price: 85000,
  //   priceLabel: "Rp 85rb",
  //   category: "Buket Bunga Balon",
  //   image: "/images/products/nama-file.jpeg",
  //   createdAt: "2026-12-01",
  // },
];

// ------------------------------------------------------------
// LOLLIPOP BUCKET
// ------------------------------------------------------------
const SNACK_POUCH = [
  {
    id: "  Snack Pouch Ukuran M",
    name: "Snack Pouch Ukuran M",
    price: 65000,
    priceLabel: "Rp 65rb",
    category: "Snack Pouch",
    image: "/images/snack-puch/Snack-pouch-Ukuran-m-65k.jpeg",
    createdAt: "2026-10-28",
  },
  {
    id: "  Snack Pouch Ukuran S",
    name: "Snack Pouch Ukuran S",
    price: 42000,
    priceLabel: "Rp 42rb",
    category: "Snack Pouch",
    image: "/images/snack-puch/Snack-pouch-Ukuran-s-42k.jpeg",
    createdAt: "2026-10-28",
  },
  // Tambah produk Snack Pouch di sini:
  // {
  //   id: "snack-pouch-baru",
  //   name: "Nama Produk",
  //   price: 65000,
  //   priceLabel: "Rp 65rb",
  //   category: "Snack Pouch",
  //   image: "/images/products/nama-file.jpeg",
  //   createdAt: "2026-12-01",
  // },
];

// Jangan ubah bagian ini — otomatis menggabungkan semua kategori.
export const PRODUCTS = [
  ...PAPAN_AKRILIK,
  ...FLOWER_BOX,
  ...BUKET_BUNGA_BALON,
  ...SNACK_POUCH,
];
