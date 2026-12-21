import type { Metadata } from "next";
import type { Content } from "@/content/en";

export type Lang = Content["lang"];
export type PageKey = keyof Content["meta"];

export const PAGES: PageKey[] = ["home", "services", "about", "contact"];

export const ROUTES: Record<PageKey, Record<Lang, string>> = {
  home: { en: "/", es: "/es" },
  services: { en: "/services", es: "/es/servicios" },
  about: { en: "/about", es: "/es/nosotros" },
  contact: { en: "/contact", es: "/es/contacto" },
};

// Title, description and the links that tell search engines about the other language
export function pageMetadata(t: Content, page: PageKey): Metadata {
  const { en, es } = ROUTES[page];
  return {
    ...t.meta[page],
    alternates: {
      canonical: ROUTES[page][t.lang],
      languages: { en, es, "x-default": en },
    },
  };
}
