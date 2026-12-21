import AboutPage from "@/components/pages/AboutPage";
import { es } from "@/content/es";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata(es, "about");

export default function Page() {
  return <AboutPage t={es} />;
}
