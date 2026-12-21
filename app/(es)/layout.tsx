import SiteDocument, { siteMetadata } from "@/components/SiteDocument";
import { es } from "@/content/es";

export const metadata = siteMetadata("es_PR");

export default function SpanishLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument t={es}>{children}</SiteDocument>;
}
