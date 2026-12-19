/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Situs sepenuhnya statis: di-export ke folder out/ untuk Cloudflare Pages.
  output: "export",
  // Optimasi gambar Next.js butuh server; pada static export gambar disajikan apa adanya.
  images: { unoptimized: true },
};

export default nextConfig;
