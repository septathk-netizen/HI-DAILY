# Hi Daily: Katalog & Pemesanan Sewa Dekorasi Acara

**Website katalog dan pemesanan online untuk UMKM sewa papan akrilik, flower box, dan dekorasi acara di Metro, Lampung.**

### 🔗 Live Demo: [hi-daily.pages.dev](https://hi-daily.pages.dev)

![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=flat&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=flat&logo=react&logoColor=61DAFB)
![CSS Modules](https://img.shields.io/badge/CSS_Modules-1572B6?style=flat&logo=css3&logoColor=white)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare_Pages-F38020?style=flat&logo=cloudflare&logoColor=white)

<p align="center">
  <img src="docs/screenshot-mobile.png" alt="Tampilan website Hi Daily di ponsel" width="320">
</p>

---

## Latar Belakang

Hi Daily adalah usaha lokal yang menyewakan papan ucapan akrilik, flower box, dan dekorasi acara. Sebelumnya semua pesanan diterima manual lewat chat: pelanggan harus bertanya model yang tersedia, harga, lalu mengetik ulang detail pesanan. Prosesnya lambat dan rawan salah informasi.

**Solusi:** website katalog yang menampilkan seluruh produk beserta harganya, dan form pemesanan yang otomatis menyusun pesan WhatsApp lengkap (nama, ucapan, alamat, tanggal, dan jam acara). Pelanggan cukup memilih produk, mengisi form, lalu pesanan langsung terkirim ke pemilik usaha dalam format rapi.

## Peran Saya

Saya mengerjakan proyek ini secara mandiri, dari awal sampai online:

- **UI/UX Design**: merancang tampilan mobile-first, karena hampir semua pelanggan datang dari ponsel
- **Frontend Development**: membangun seluruh komponen dengan Next.js dan React
- **SEO Lokal**: mengoptimalkan website agar mudah ditemukan di pencarian Google area Metro, Lampung
- **Deployment & CI/CD**: hosting di Cloudflare Pages dengan deploy otomatis setiap ada perubahan di GitHub

## Fitur Utama

- 🗂️ **Katalog per kategori**: filter produk berdasarkan jenis dekorasi
- ↕️ **Urutkan produk**: termurah, termahal, atau terbaru
- 📅 **Date picker buatan sendiri**: kalender pemilihan tanggal acara tanpa library pihak ketiga
- 💬 **Pemesanan via WhatsApp otomatis**: data form diubah menjadi pesan siap kirim
- 📱 **Responsif & mobile-first**: nyaman dipakai di layar ponsel maupun desktop
- 🔍 **SEO lokal**: metadata & Open Graph, sitemap, robots.txt, serta structured data `schema.org/LocalBusiness` yang konsisten dengan Google Business Profile

## Tech Stack

| Bagian | Teknologi |
|---|---|
| Framework | Next.js 15 (App Router, static export) |
| UI | React 19 |
| Styling | CSS Modules (tanpa framework CSS) |
| Hosting | Cloudflare Pages (CDN global) |
| CI/CD | GitHub → Cloudflare Pages, deploy otomatis tiap push |

## Tantangan & Pembelajaran

- **Memilih arsitektur yang tepat untuk UMKM.** Website dibuat sebagai *static export* sehingga tidak butuh server: biaya hosting nol, tetap cepat karena disajikan dari CDN, dan nyaris tanpa perawatan.
- **Membangun komponen tanpa UI library.** Date picker, menu urut, dan modal pemesanan saya tulis sendiri agar ukuran halaman tetap kecil dan tampilan sesuai desain.
- **SEO untuk bisnis lokal.** Saya menyelaraskan nama, alamat, dan kontak usaha di website, structured data, dan Google Business Profile supaya bisnis lebih mudah muncul di Google Search dan Maps.

---

⭐ Lihat langsung hasilnya di **[hi-daily.pages.dev](https://hi-daily.pages.dev)**
