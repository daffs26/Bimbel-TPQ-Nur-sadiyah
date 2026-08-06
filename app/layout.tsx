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
  title: "Bimbel/TPQ Nur'sadiyah — Bimbel & TPQ Terpercaya di Kedoya, Jakarta Barat",
  description:
    "Bimbingan belajar dan TPQ untuk anak Pra-Sekolah hingga SD di Kedoya, Kebon Jeruk, Jakarta Barat. Pendekatan keibuan, suasana kekeluargaan, sejak 2018. Daftar sekarang!",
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
  openGraph: {
    title: "Bimbel/TPQ Nur'sadiyah — Bimbel & TPQ Terpercaya di Kedoya",
    description:
      "Pendampingan belajar penuh kasih sayang untuk anak Pra-Sekolah hingga SD. Dengan pendekatan keibuan yang memahami setiap anak. Sejak 2018.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={plusJakarta.variable}>
      <body>{children}</body>
    </html>
  );
}
