import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Criollo Cafe | Luxury Digital Experience",
  description: "A premium digital experience for Criollo Cafe. Continental, Coffee, Asian in the heart of Lucknow.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen bg-cafe-bg text-cafe-cream font-sans flex flex-col selection:bg-cafe-gold/30 selection:text-cafe-cream">
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
