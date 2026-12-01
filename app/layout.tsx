import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { ThemeProvider } from "@/providers/ThemeProvider";
import { SITE_URL } from "@/lib/constants";
import "@/app/globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Pernikahan Habib & Linda — 06 Desember 2026",
  description:
    "Dengan penuh kebahagiaan, kami mengundang Anda untuk menyaksikan dan memberikan doa restu atas pernikahan Habib Shibghatallah & Linda Nur'ain pada Minggu, 06 Desember 2026 di Grand Ballroom Nusantara, Gorontalo.",
  keywords: [
    "pernikahan",
    "wedding",
    "Habib Shibghatallah",
    "Linda Nur'ain Yusuf",
    "undangan digital",
    "Gorontalo",
    "2026",
    "#HabibLinda2026",
  ],
  authors: [{ name: "Habib & Linda" }],
  creator: "Habib & Linda",
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: "/images/og-image.jpg",
  },
  robots: {
    index: true,
    follow: false,
    googleBot: {
      index: true,
      follow: false,
    },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Pernikahan Habib & Linda — 06 Desember 2026",
    description:
      "Kami mengundang Anda untuk menyaksikan dan memberikan doa restu atas pernikahan kami. Minggu, 6 Desember 2026, Masjid Agung Baiturrahim, Gorontalo.",
    siteName: "Undangan Pernikahan Habib & Linda",
    locale: "id_ID",
    images: [
      {
        url: `${SITE_URL}/images/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Pernikahan Habib Shibghatallah & Linda Nur'ain Yusuf",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pernikahan Habib & Linda — 06 Desember 2026",
    description:
      "Kami mengundang Anda untuk menyaksikan momen bahagia kami. Minggu, 06 Desember 2026, Gorontalo.",
    images: [`${SITE_URL}/images/og-image.png`],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFF8E7" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0A08" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
