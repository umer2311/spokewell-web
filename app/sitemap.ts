import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { allPaths } from "@/lib/paths";
import { absolute, alternates } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPaths().flatMap((path) => routing.locales.map((locale) => ({ url: absolute(path, locale), alternates: { languages: alternates(path) } })));
}
