import HomePage from "@/components/pages/HomePage";
import { es } from "@/content/es";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata(es, "home");

export default function Page() {
  return <HomePage t={es} />;
}
