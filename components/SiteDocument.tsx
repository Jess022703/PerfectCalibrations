// Document shell shared by the English and Spanish root layouts
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/app/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import type { Content } from "@/content/en";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const siteMetadata = (locale: string): Metadata => ({
  // Makes the link-preview image an absolute URL
  metadataBase: new URL("https://perfectcalibrations.com"),
  openGraph: { type: "website", siteName: "Perfect Calibrations Inc.", locale },
  twitter: { card: "summary_large_image" },
});

export default function SiteDocument({ t, children }: { t: Content; children: React.ReactNode }) {
  return (
    <html lang={t.lang} className={inter.className}>
      <body className="min-h-screen flex flex-col">
        <Navbar lang={t.lang} nav={t.nav} />
        <main className="flex-1">{children}</main>
        <Footer t={t} />
      </body>
    </html>
  );
}
