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
  title: "Perfect Calibrations Inc. | cGMP Instrument Calibration | Puerto Rico",
  description:
    "Perfect Calibrations Inc. provides precision instrument calibration, IQ/OQ/PQ equipment qualification, and cGMP compliance services for pharmaceutical and industrial manufacturing in Puerto Rico.",
  keywords:
    "instrument calibration, cGMP, IQ OQ PQ, pharmaceutical calibration, Puerto Rico, tablet coating machine, equipment qualification",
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
