import type { Metadata } from "next";
import { settings } from "@/lib/content";
import type { SitePage } from "@/lib/content/schema";
import { absoluteUrl, isProductionDeployment } from "./origin";

const shareImages = {
  "/": "/share/home.jpg",
  "/about-us": "/share/about.jpg",
  "/services": "/share/services.jpg",
  "/new-builds": "/share/new-builds.jpg",
  "/contact-us": "/share/contact.jpg",
} satisfies Record<SitePage["path"], string>;

export function pageMetadata(page: SitePage): Metadata {
  const title = page.seo?.title ?? page.title;
  const description = page.seo?.description ?? page.description;
  const image = page.seo?.image ?? {
    src: shareImages[page.path],
    width: 1200,
    height: 630,
    alt: page.hero.image.alt,
  };
  const index = isProductionDeployment && page.seo?.noIndex !== true;

  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(page.path) },
    robots: { index, follow: index },
    openGraph: {
      type: "website",
      locale: "en_NZ",
      siteName: settings.name,
      url: absoluteUrl(page.path),
      title,
      description,
      images: [{ url: absoluteUrl(image.src), alt: image.alt, width: image.width, height: image.height }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: absoluteUrl(image.src), alt: image.alt }],
    },
  };
}
