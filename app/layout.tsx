import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-primary",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bimbel & TPQ Nur'sadiyah Kedoya — Les Calistung & Ngaji",
  description:
    "Bimbel & TPQ di Kedoya, Jakarta Barat untuk anak Pra-Sekolah & SD. Bimbingan belajar & mengaji terpercaya dengan suasana kekeluargaan sejak 2018.",
  keywords: [
    "bimbel Kedoya",
    "les privat Jakarta Barat",
    "bimbel Kebon Jeruk",
    "TPQ Kedoya",
    "les calistung",
    "bimbel anak SD",
    "taman pendidikan al-quran Kedoya",
    "les baca tulis hitung",
    "bimbel terpercaya Jakarta Barat",
  ],
  verification: {
    google: "yk8gedAGB76Tmb_6Wmrv1qzKdw4ckK86hRQCGbVVx7Q",
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "Bimbel & TPQ Nur'sadiyah Kedoya",
    description:
      "Bimbingan belajar & mengaji Al-Quran terpercaya untuk anak Pra-Sekolah hingga SD di Kedoya, Kebon Jeruk. Suasana nyaman & kekeluargaan sejak 2018.",
    type: "website",
    locale: "id_ID",
    siteName: "Bimbel/TPQ Nur'sadiyah",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bimbel & TPQ Nur'sadiyah Kedoya",
    description:
      "Bimbingan belajar & mengaji Al-Quran terpercaya untuk anak Pra-Sekolah hingga SD di Kedoya, Kebon Jeruk. Suasana nyaman & kekeluargaan sejak 2018.",
    images: ["https://bimbel-tpq-nursadiyah.vercel.app/logo.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={plusJakarta.variable}>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Bimbel/TPQ Nur'sadiyah",
              "image": "https://bimbel-tpq-nursadiyah.vercel.app/logo.png",
              "@id": "https://bimbel-tpq-nursadiyah.vercel.app/#localbusiness",
              "url": "https://bimbel-tpq-nursadiyah.vercel.app",
              "telephone": "+6281295989582",
              "priceRange": "$$",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Jl. Adhikarya II No.104 1, RT.1/RW.2, Kedoya Selatan, Kec. Kebon Jeruk",
                "addressLocality": "Jakarta Barat",
                "addressRegion": "DKI Jakarta",
                "postalCode": "11520",
                "addressCountry": "ID"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": -6.1753,
                "longitude": 106.7658
              },
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday"
                  ],
                  "opens": "08:00",
                  "closes": "16:00"
                }
              ]
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Bimbel/TPQ Nur'sadiyah",
              "alternateName": ["Bimbel TPQ Nursadiyah", "Nursadiyah"],
              "url": "https://bimbel-tpq-nursadiyah.vercel.app"
            })
          }}
        />
      </body>
    </html>
  );
}
