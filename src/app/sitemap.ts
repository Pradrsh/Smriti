import type { MetadataRoute } from "next";
import { getAllAttacks } from "@/lib/data";
import { locales } from "@/lib/i18n";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://smriti-olive.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const attacks = getAllAttacks();
  const staticRoutes = [
    "",
    "/timeline",
    "/explore",
    "/map",
    "/statistics",
    "/memorial",
    "/about",
    "/report",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const lang of locales) {
    for (const route of staticRoutes) {
      entries.push({
        url: `${BASE_URL}/${lang}${route}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: route === "" ? 1.0 : 0.8,
      });
    }
    for (const attack of attacks) {
      entries.push({
        url: `${BASE_URL}/${lang}/attacks/${attack.slug}`,
        lastModified: new Date(attack.lastVerified),
        changeFrequency: "monthly",
        priority: 0.9,
      });
    }
  }

  return entries;
}
