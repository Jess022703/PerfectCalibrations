import ContactPage from "@/components/pages/ContactPage";
import { es } from "@/content/es";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata(es, "contact");

export default function Page() {
  return <ContactPage t={es} />;
}
