import type { Metadata, Viewport } from "next";
import {
  Cinzel,
  Cormorant_Garamond,
  Lora,
  Noto_Serif_Devanagari,
} from "next/font/google";
import "./globals.css";
import { weddingConfig } from "@/config/wedding";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const devanagari = Noto_Serif_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#72191c",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(weddingConfig.seo.siteUrl),
  title: weddingConfig.seo.title,
  description: weddingConfig.seo.description,
  keywords: [
    "Sahil Godwal",
    "Mudra",
    "Wedding Invitation",
    "Reception Ceremony",
    "Godwal Family",
    "Bahadurgarh",
    "31 January 2027",
  ],
  openGraph: {
    title: weddingConfig.seo.title,
    description: weddingConfig.seo.description,
    type: "website",
    locale: "en_IN",
    siteName: "Sahil Weds Mudra",
  },
  twitter: {
    card: "summary_large_image",
    title: weddingConfig.seo.title,
    description: weddingConfig.seo.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${lora.variable} ${devanagari.variable} ${cinzel.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ivory text-ink selection:bg-maroon/15 selection:text-maroon-deep">
        {children}
      </body>
    </html>
  );
}
