import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Figtree, Fraunces } from "next/font/google";
import "./globals.css";

const serif = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
  display: "swap",
});

const sans = Figtree({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dcakes.in"),
  title: {
    default: "D Cakes | Cake shop in Kuthuparamba, Thalassery",
    template: "%s | D Cakes",
  },
  description:
    "Fresh cream cakes, custom celebration cakes and same-day delivery in Kuthuparamba and Thalassery. Rated 4.9 on Google by 240+ customers. ₹400 to ₹1,600.",
  keywords: [
    "D Cakes",
    "cake shop Kuthuparamba",
    "Thalassery cakes",
    "custom cakes Kerala",
    "birthday cake Kuthuparamba",
    "fresh cream cake",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/logo.png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/logo.png" },
    ],
    shortcut: "/logo.png",
  },
  openGraph: {
    title: "D Cakes | Cake shop in Kuthuparamba, Thalassery",
    description:
      "Fresh cream cakes, custom celebration cakes and same-day delivery in Kuthuparamba and Thalassery. Rated 4.9 on Google by 240+ customers.",
    url: "https://dcakes.in",
    siteName: "D Cakes",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        type: "image/jpeg",
        alt: "D Cakes - Artisanal Cakes in Kuthuparamba & Thalassery",
      },
      {
        url: "/hero-video-poster.jpg",
        width: 1280,
        height: 720,
        type: "image/jpeg",
        alt: "D Cakes - First frame of cake crafting atelier",
      },
      {
        url: "/logo.png",
        width: 90,
        height: 90,
        type: "image/png",
        alt: "D Cakes Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "D Cakes | Cake shop in Kuthuparamba, Thalassery",
    description:
      "Fresh cream cakes, custom celebration cakes and same-day delivery in Kuthuparamba and Thalassery. Rated 4.9 on Google by 240+ customers.",
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#1C1412",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
