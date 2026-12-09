import type { MetadataRoute } from "next";
import { additionalRoutes, legalNavigation, siteConfig, siteNavigation } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const paths = [
    ...siteNavigation.map((item) => item.href),
    ...additionalRoutes,
    ...legalNavigation.map((item) => item.href)
  ];

  return Array.from(new Set(paths)).map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified
  }));
}
