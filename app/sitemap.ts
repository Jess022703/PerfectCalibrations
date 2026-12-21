import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/about", "/contact"].map((path) => ({
    url: `https://perfectcalibrations.com${path}`,
  }));
}
