// Root layout — wraps every page with the shared Navbar, Footer, and global styles
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Load Inter from Google Fonts — applied to the whole document
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  // Makes the link-preview image (app/opengraph-image.png) an absolute URL
  metadataBase: new URL("https://perfectcalibrations.com"),
  openGraph: { type: "website", siteName: "Perfect Calibrations Inc." },
  twitter: { card: "summary_large_image" },
  title: "Perfect Calibrations Inc. | NIST-Traceable Calibration | Vega Alta, Puerto Rico",
  description:
    "Perfect Calibrations Inc. provides NIST-traceable instrument calibration, FAT/SAT/IQ/OQ/PQ equipment qualification, coating machine and tablet press services, and cGMP compliance support for pharmaceutical manufacturing — based in Vega Alta, Puerto Rico, serving 14 countries.",
  keywords:
    "instrument calibration, NIST traceable, cGMP, IQ OQ PQ, FAT SAT, pharmaceutical calibration, Puerto Rico, Vega Alta, tablet coating machine, Accela-Cota, tablet press, equipment qualification",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body className="min-h-screen flex flex-col">
        {/* Sticky navigation bar — appears on every page */}
        <Navbar />

        {/* Page content injected here */}
        <main className="flex-1">{children}</main>

        {/* Site footer — appears on every page */}
        <Footer />
      </body>
    </html>
  );
}
