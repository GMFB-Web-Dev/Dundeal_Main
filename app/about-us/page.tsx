import { SitePageView } from "@/components/sections/site-page";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";

const page = getPage("/about-us");

export const metadata = pageMetadata(page);

export default function AboutPage() {
  return <SitePageView page={page} />;
}
