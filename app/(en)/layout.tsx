import SiteDocument, { siteMetadata } from "@/components/SiteDocument";
import { en } from "@/content/en";

export const metadata = siteMetadata("en_US");

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument t={en}>{children}</SiteDocument>;
}
