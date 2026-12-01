import { Inter } from "next/font/google";
import "./globals.css";
import {
  BUSINESS_ADDRESS,
  GOOGLE_MAPS_URL,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  WHATSAPP_INTERNATIONAL,
} from "@/lib/config";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const ogImage = {
  url: "/images/products/papan-wedding.jpeg",
  width: 1242,
  height: 1407,
  alt: "Papan wedding akrilik sewa Hi Daily di Metro, Lampung",
};

export const viewport = {
  colorScheme: "light",
  themeColor: "#f3e2e5",
};

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sewa Papan Akrilik & Flower Box Metro Lampung | Hi Daily",
    template: "%s | Hi Daily",
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "sewa papan akrilik Metro Lampung",
    "papan bunga Metro Lampung",
    "flower box Metro Lampung",
    "buket bunga balon Metro Lampung",
    "dekorasi wedding Metro Lampung",
    "Hi Daily akrilik Lampung",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: SITE_NAME,
    title: "Sewa Papan Akrilik & Flower Box Metro Lampung | Hi Daily",
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sewa Papan Akrilik & Flower Box Metro Lampung | Hi Daily",
    description: SITE_DESCRIPTION,
    images: [ogImage.url],
  },
  robots: { index: true, follow: true },
};

// Data statis dan dikendalikan di repo, bukan input pengguna.
const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  telephone: WHATSAPP_INTERNATIONAL,
  image: `${SITE_URL}/images/products/logo.jpeg`,
  priceRange: "Rp60.000 - Rp120.000",
  hasMap: GOOGLE_MAPS_URL,
  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS_ADDRESS,
    addressLocality: "Metro",
    addressRegion: "Lampung",
    addressCountry: "ID",
  },
  areaServed: {
    "@type": "City",
    name: "Metro",
    containedInPlace: { "@type": "AdministrativeArea", name: "Lampung" },
  },
  sameAs: [GOOGLE_MAPS_URL],
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
