import ContactPage from "@/components/pages/ContactPage";
import { en } from "@/content/en";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata(en, "contact");

export default function Page() {
  return <ContactPage t={en} />;
}
