# Plan Website Hi Daily — Sewa Akrilik

## 1. Ringkasan

Desain FigCraft `Akrilika-Mobile.figcraft` akan dibuat menjadi **website katalog sewa papan akrilik / dekorasi acara** milik **Hi Daily** (Metro, Lampung).

Jenis website: **landing page + katalog produk dengan pemesanan via WhatsApp** (bukan e-commerce dengan keranjang/pembayaran online).

Alur utama:

1. Pengunjung melihat hero + mini peta lokasi.
2. Memilih kategori/Filter dan mengurutkan produk.
3. Menekan **“Pesan WA”** pada kartu produk.
4. Mengisi form (nama, ucapan, alamat, catatan, tanggal, jam).
5. Menekan **“Kirim via WhatsApp”** → membuka `wa.me` dengan pesan terisi.

## 2. Keputusan teknis

- **Framework:** Next.js menggunakan **App Router** (folder `app/`, bukan Pages Router).
- **Bahasa:** JavaScript (JSX). TypeScript bisa ditambahkan kemudian.
- **Styling:** CSS biasa — `app/globals.css` untuk token/reset, dan **CSS Modules** per komponen (`Component.module.css`). **Tanpa Tailwind.**
- **Font:** `next/font/google` → Inter (400 / 600 / 700). Di FigCraft: Regular / Semi Bold / Bold.
- **Data:** statis dulu dari file `data/products.js`. Belum perlu database/API.
- **State:** React `useState` di komponen client untuk filter, sort, like, dan modal.
- **Target awal:** mobile-first (baseline 390px), lalu responsive ke desktop.

## 3. Sumber desain

- File: `C:\Users\RYZEN\Desktop\Akrilika-Mobile.figcraft`
- Frame utama: `01 · Mobile — Sewa Akrilik` (node `2`, 390×844)
- Frame kondisi popup: `02 · Mobile — Pop-up Pesan WA` (node `205`)
- Overlay sort: `Sort menu (overlay) — dibuka` (node `112`)
- Komponen kartu: `Card Produk` (node `37`)

> Catatan: dokumen FigCraft sedang memiliki perubahan belum tersimpan. Plan ini hanya membaca desain, tidak mengubah menyimpan file FigCraft.

## 4. Design tokens

Letakkan di `:root` pada `app/globals.css`.

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `--bg` | `#F3E2E5` | Background halaman / chip aktif |
| `--surface` | `#FFFFFF` | Kartu produk, modal, menu |
| `--text` | `#3C2623` | Judul, label form, brand |
| `--muted` | `#8C7572` | Subtitle brand |
| `--muted-2` | `#9A8582` | `/hari`, catatan bawah |
| `--border` | `#E6D6D7` | Border menu/teks hero |
| `--accent` | `#C4777D` | Harga, tombol WA |
| `--hero-from` | `#533E3B` | Gradient hero atas |
| `--hero-to` | `#250E0A` | Gradient hero bawah |
| `--hero-pill` | `rgba(255,255,255,.12)` | Pill “Sewa AKRILIK” |
| `--shadow-hero` | `0 12px 28px rgba(37,14,10,.20)` | Hero card |
| `--shadow-card` | `0 8px 20px rgba(37,14,10,.08)` | Kartu produk |
| `--shadow-modal` | `0 18px 36px rgba(37,14,10,.25)` | Pop-up & sort |
| `--radius-hero` | `24px` | Hero |
| `--radius-card` | `18px` | Kartu produk |
| `--radius-modal` | `20px` | Pop-up |
| `--radius-sort` | `14px` | Menu sort |
| `--radius-button` | `19px` | Tombol kirim |

## 5. Struktur folder

```text
website HI DAILY/
├─ app/
│  ├─ layout.js              # metadata, font Inter, import globals.css
│  ├─ page.js                # halaman utama (server component)
│  ├─ globals.css            # reset + token + utilitas kecil
│  └─ favicon.ico            # dari logo Hi Daily
├─ components/
│  ├─ SiteHeader.jsx / .module.css
│  ├─ HeroCard.jsx / .module.css
│  ├─ MiniMap.jsx / .module.css
│  ├─ CategoryChips.jsx / .module.css
│  ├─ SortMenu.jsx / .module.css
│  ├─ ProductCard.jsx / .module.css
│  ├─ ProductGrid.jsx / .module.css
│  └─ OrderModal.jsx / .module.css
├─ data/
│  └─ products.js            # produk + kategori + opsi sort
├─ lib/
│  ├─ config.js              # WHATSAPP_NUMBER = '6283839128540'
│  └─ whatsapp.js            # builder URL wa.me + teks pesan
├─ public/
│  └─ images/products/       # salinan foto dari aset_img/ (dipakai Next.js)
├─ aset_img/                 # sumber asli foto, jangan ditimpa
└─ plan.md
```

Inisialisasi (di folder ini, biarkan `aset_img` tetap ada):

```bash
npx create-next-app@latest . --js --app --no-tailwind --eslint --use-npm
npm run dev
```

## 6. Pemetaan desain → komponen

| FigCraft | Komponen | Catatan |
| --- | --- | --- |
| Header `Hi Daily` + subtitle | `SiteHeader` | Logo + “Papan Bunga & Flower Box” |
| `Hero card` + `Mini map` | `HeroCard`, `MiniMap` | Gradient, pill, headline, sub, pin “metro lampung” |
| `Category chips` | `CategoryChips` | Semua / Papan Akrilik / Flower Box / Buket Bunga Balon / Lollipop Bucket |
| `Button · Urutkan` + overlay | `SortMenu` | 4 opsi: Paling banyak like, Paling murah, Paling mahal, Terbaru |
| `Card Produk` (komponen) | `ProductCard` | Foto, judul, harga `/hari`, like, “Pesan WA” |
| `Pop-up Pesan WA` | `OrderModal` | Form + ringkasan produk + tanggal & jam + tombol kirim |
| Connector “klik Pesan WA” | — | Dokumentasi interaksi, bukan elemen UI |

Teks hero yang dipakai persis:

- Eyebrow: `Sewa AKRILIK`
- Headline: `Papan akrilik untuk momenmu.`
- Sub: `Sewa papan estetik, siap kirim kapan saja di Metro, Lampung.`

## 7. Data produk awal

`data/products.js` berisi minimal 4 produk dari desain:

| Nama | Harga | Kategori | Likes |
| --- | --- | --- | --- |
| Papan Wedding | Rp 80rb / hari | Papan Akrilik | 24 |
| biru boy | Rp 60rb / hari | Papan Akrilik | 18 |
| read hard | Rp 120rb / hari | Flower Box | 31 |
| kasianto | Rp 60rb / hari | Lollipop Bucket | 12 |

Struktur tiap item:

```js
{
  id: 'papan-wedding',
  name: 'Papan Wedding',
  price: 80000,
  priceLabel: 'Rp 80rb',
  category: 'Papan Akrilik',
  likes: 24,
  image: '/images/products/papan-wedding.jpeg',
  createdAt: '2026-11-01'
}
```

Harga ditampilkan dengan `priceLabel`, sorting pakai `price` angka.

Sumber foto di `aset_img/` (5 file):

```text
aset_img/WhatsApp Image 2026-10-16 at 20.14.01.jpeg
aset_img/WhatsApp Image 2026-10-16 at 20.17.32.jpeg
aset_img/WhatsApp Image 2026-10-16 at 20.17.37.jpeg
aset_img/WhatsApp Image 2026-10-16 at 20.17.54.jpeg
aset_img/WhatsApp Image 2026-11-29 at 13.27.18.jpeg
```

Mapping **pasti** (diverifikasi dari hash SHA-256 image fill di FigCraft):

| File `aset_img/` | Hash | Dipakai di |
| --- | --- | --- |
| `WhatsApp Image 2026-10-16 at 20.14.01.jpeg` | `35e153f1…` | `biru boy` + contoh foto di pop-up |
| `WhatsApp Image 2026-10-16 at 20.17.32.jpeg` | `30872e96…` | `Papan Wedding` |
| `WhatsApp Image 2026-10-16 at 20.17.37.jpeg` | `f567b166…` | `read hard` |
| `WhatsApp Image 2026-10-16 at 20.17.54.jpeg` | `a9b98d61…` | `kasianto` |
| `WhatsApp Image 2026-11-29 at 13.27.18.jpeg` | `4decd423…` | Logo `HI DAILY` |

Path di `data/products.js` memakai `/images/products/...` karena Next.js hanya menyajikan file dari `public/`, jadi file dari `aset_img/` **disalin dan direnam** ke `public/images/products/` (file asli tidak diubah).

## 8. Interaksi

1. **Filter kategori** — klik chip mengubah `activeCategory`; chip aktif memakai `--accent` / teks putih.
2. **Sort** — tombol “Urutkan” membuka menu. Pilihan mengubah urutan `products`:
   - `likes` desc, `price` asc, `price` desc, `createdAt` desc.
   - Klik luar menu / Escape menutup.
3. **Like** — toggle lokal per produk; angka likes bertambah. Opsi lanjut: simpan di `localStorage`.
4. **Pesan WA** — buka `OrderModal` dengan produk yang dipilih.
5. **Modal** — tutup via tombol X, backdrop, atau Escape; kunci scroll body; fokus ke input pertama saat dibuka.
6. **Form** — `nama`, `ucapan`, `alamat`, `catatan`, `tanggal` (`input type="date"`), `jam` (`input type="time"`).
7. **Kirim** — validasi nama/alamat/tanggal wajib, lalu buka WhatsApp.

## 9. Template pesan WhatsApp

`lib/whatsapp.js` menyusun URL:

```text
https://wa.me/<NOMOR>?text=<encodeURIComponent(pesan)>
```

Isi pesan:

```text
Halo Hi Daily, saya mau sewa {nama produk} ({priceLabel}/hari).

Nama Pemesan: {nama}
Ucapan: {ucapan}
Alamat Pengiriman: {alamat}
Catatan Tambahan: {catatan}
Tanggal: {tanggal}
Jam: {jam}
```

Nomor bisnis sudah ditentukan: **0838-3912-8540**. Di `lib/config.js` disimpan dalam format internasional untuk `wa.me`:

```js
export const WHATSAPP_NUMBER = '6283839128540'; // 083839128540 -> 62 + 83839128540
export const WHATSAPP_DISPLAY = '0838-3912-8540';
```

Tidak ada tanda `+`, spasi, atau tanda hubung di `WHATSAPP_NUMBER` karena `wa.me` mengharuskan angka saja.

## 10. Responsive / strategi layout

Karena permintaan final adalah **presisi sesuai FigCraft**, implementasi mempertahankan artboard **390 × 844** apa adanya:

- **Semua layar:** artboard 390px tetap utuh; pada layar ≥430px artboard ditengahkan di atas kanvas `#1E1E1E` (warna background dokumen FigCraft).
- **Posisi** memakai koordinat absolut dari node FigCraft (header, hero, chips, kartu, modal), bukan grid responsif yang diubah-ubah.
- Grid katalog memakai 2 kolom 170px dengan `column-gap: 10px` dan `row-gap: 16px`, identik dengan frame `01 · Mobile — Sewa Akrilik`.
- Modal memakai ukuran dan posisi persis `320 × 502` pada `x:35, y:171` relatif artboard.

Jika kelak ingin versi desktop yang benar-benar melebar (bukan artboard centered), itu akan jadi desain baru dan bukan lagi presisi terhadap file yang ada.

## 11. Aset

- **Sumber foto final: `aset_img/`** (sesuai konfirmasi). Tidak perlu export dari FigCraft.
- 4 foto produk sudah disalin ke `public/images/products/` dengan nama sederhana (`papan-wedding.jpeg`, `biru-boy.jpeg`, `read-hard.jpeg`, `kasianto.jpeg`) sesuai mapping hash di atas.
- File `2026-11-29 at 13.27.18.jpeg` dipakai sebagai logo header **dan** favicon (`app/icon.jpeg`).
- Folder `aset_img/` tetap dipertahankan sebagai arsip sumber; jangan dihapus atau ditimpa.
- Tambahkan `alt` deskriptif pada setiap gambar.

## 12. Aksesibilitas & SEO

- Semantik: `<header>`, `<main>`, `<section>`, `<dialog>`/`role="dialog"` untuk modal.
- `aria-label` untuk tombol like, urutkan, dan tutup.
- `aria-pressed` pada chip aktif dan tombol like.
- `prefers-reduced-motion` untuk transisi modal.
- Metadata di `app/layout.js`: title `Hi Daily — Sewa Papan Akrilik Metro Lampung`, description, Open Graph.
- Favicon dari logo `HI DAILY`.

## 13. Langkah implementasi

1. Init Next.js App Router + CSS (tanpa Tailwind) di folder ini.
2. Buat `globals.css` berisi token + reset + font Inter.
3. Buat `data/products.js`, `lib/config.js`, `lib/whatsapp.js`.
4. Bangun `SiteHeader`, `HeroCard` (mini map di dalamnya).
5. Bangun `CategoryChips`, `SortMenu`, `ProductCard`, `ProductGrid`.
6. Bangun `OrderModal` + logika WhatsApp.
7. Rapikan centering artboard di desktop dan aksesibilitas.
8. Pakai nomor WhatsApp `6283839128540` dan salin foto dari `aset_img/` ke `public/images/products/`.
9. Verifikasi di browser (mobile + desktop).

## 14. Verifikasi

- `npm run dev` → buka `http://localhost:3000`.
- Cek artboard 390px dan tampilan centered di 1280px.
- Cek filter, sort, like, buka/tutup modal, Escape, backdrop.
- Cek URL `wa.me` sudah ter-encode dengan benar dan pesan terbaca.
- Cek console browser tidak ada error.
- Cek tidak ada perubahan tersimpan ke file `.figcraft` selama pengerjaan.

## 15. Di luar scope

- Keranjang, checkout, pembayaran online, akun user.
- Database/stok real-time, API pesanan, notifikasi otomatis.
- Halaman admin dan multi-bahasa.

## 16. Pertanyaan yang perlu dikonfirmasi sebelum deploy

- Teks/CTA tambahan (Instagram, alamat lengkap, jam operasional) ingin ditambahkan atau tidak.

Sudah dikonfirmasi: nomor WhatsApp **0838-3912-8540** dan sumber foto **folder `aset_img/`**.

## 17. Status implementasi

Website sudah dibuat di folder ini dengan struktur di atas.

- `npm run build` **berhasil** (Next.js 15.5.29, halaman `/` static).
- `npm run dev` → `http://localhost:3000` sudah diverifikasi di headless browser.
- Posisi relatif artboard sesuai FigCraft: hero `y=106`, chips `y=346`, kartu pertama `y=438`.
- Urutan awal produk mengikuti artboard: `Papan Wedding`, `biru boy`, `read hard`, `kasianto`.
- Filter kategori, menu urutkan, modal, Escape, dan popup WhatsApp sudah diuji.
- Popup WhatsApp terverifikasi membuka nomor `6283839128540` dengan pesan ter-encode.
- Console browser: **0 error**, **0 failed request**.

Catatan: saya tidak bisa melihat screenshot secara visual di sesi ini, jadi verifikasi dilakukan lewat snapshot accessibility tree, DOM geometry, dan interaksi browser—bukan dengan membaca gambar screenshot.
