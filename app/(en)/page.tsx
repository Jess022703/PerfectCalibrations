import HomePage from "@/components/pages/HomePage";
import { en } from "@/content/en";
import { pageMetadata } from "@/lib/i18n";

export const metadata = pageMetadata(en, "home");

export default function Page() {
  return <HomePage t={en} />;
}
