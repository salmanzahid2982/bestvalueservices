import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Water Tank Cleaning Services in Qadian | Comfort Home Services",
  description:
    "Professional water tank cleaning services in Qadian & nearby areas. Safe, hygienic, and affordable cleaning for homes, apartments, and buildings.",

  openGraph: {
    title: "Water Tank Cleaning Services | Comfort Home Services",
    description:
      "Ensure clean and safe water with our professional water tank cleaning services. Serving Qadian & 15km radius. Call now for expert service.",
    url: "https://bestvalueservices.online",
    siteName: "Comfort Home Services",
    images: [
      {
        url: "https://bestvalueservices.online/images/water-tank.jpg",
        width: 1200,
        height: 630,
        alt: "Professional Water Tank Cleaning Service",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Water Tank Cleaning Services | Comfort Home Services",
    description:
      "Affordable and hygienic water tank cleaning services in Qadian. Book now for clean and safe water.",
    images: ["https://bestvalueservices.online/images/water-tank.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
