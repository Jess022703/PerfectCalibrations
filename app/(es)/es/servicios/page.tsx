import ServicesPage from "@/components/pages/ServicesPage";
import { es } from "@/content/es";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata(es, "services");

export default function Page() {
  return <ServicesPage t={es} />;
}
