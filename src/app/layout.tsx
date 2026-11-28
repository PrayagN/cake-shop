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
  title: "D Cakes | Cake shop in Kuthuparamba, Thalassery",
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
    title: "D Cakes, Kuthuparamba",
    description:
      "Fresh cream cakes and custom celebration cakes. Same-day delivery in Kuthuparamba and Thalassery.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/logo.png",
        width: 500,
        height: 500,
        alt: "D Cakes Logo",
      },
    ],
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
