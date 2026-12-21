import ServicesPage from "@/components/pages/ServicesPage";
import { en } from "@/content/en";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata(en, "services");

export default function Page() {
  return <ServicesPage t={en} />;
}
