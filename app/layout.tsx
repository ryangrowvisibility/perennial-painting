import type { Metadata } from "next";
import { Source_Serif_4, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Perennial Painting | Hamilton's Detail-First Residential Painter",
  description:
    "Perennial Painting — Cody's residential painting service in Hamilton and Burlington. Interior and exterior painting with meticulous craftsmanship, years of industry experience, and 5.0 stars across 8 reviews.",
  openGraph: {
    title: "Perennial Painting | Hamilton Painter — Years of Experience in Every Detail",
    description:
      "Interior and exterior painting in Hamilton and Burlington. Cody delivers neat, precise, detail-first results with strong communication. 5.0 stars, all recent reviews.",
    type: "website",
    locale: "en_CA",
    images: ["/images/photo1.jpg"],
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
      className={`${sourceSerif.variable} ${hanken.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
