import type { MetadataRoute } from "next";
import { getPage } from "@/lib/content";
import { pagePaths } from "@/lib/content/routes";
import { absoluteUrl, isProductionDeployment } from "@/lib/seo/origin";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isProductionDeployment) return [];

  return pagePaths.map(getPage).filter((page) => !page.seo?.noIndex).map(({ path, updatedAt }) => ({
    url: absoluteUrl(path),
    lastModified: updatedAt,
  }));
}
