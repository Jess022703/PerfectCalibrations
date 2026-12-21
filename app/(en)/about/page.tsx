import AboutPage from "@/components/pages/AboutPage";
import { en } from "@/content/en";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata(en, "about");

export default function Page() {
  return <AboutPage t={en} />;
}
