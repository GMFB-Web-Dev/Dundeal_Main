import type { MetadataRoute } from "next";
import { absoluteUrl, isProductionDeployment } from "@/lib/seo/origin";

export default function robots(): MetadataRoute.Robots {
  return isProductionDeployment
    ? {
        rules: { userAgent: "*", allow: "/", disallow: "/api/" },
        sitemap: absoluteUrl("/sitemap.xml"),
      }
    : { rules: { userAgent: "*", disallow: "/" } };
}
