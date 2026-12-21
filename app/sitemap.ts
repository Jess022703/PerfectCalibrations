import type { MetadataRoute } from "next";
import { PAGES, ROUTES } from "@/lib/i18n";

const url = (path: string) => `https://perfectcalibrations.com${path === "/" ? "" : path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) => {
    const { en, es } = ROUTES[page];
    const alternates = { languages: { en: url(en), es: url(es) } };
    return [{ url: url(en), alternates }, { url: url(es), alternates }];
  });
}
