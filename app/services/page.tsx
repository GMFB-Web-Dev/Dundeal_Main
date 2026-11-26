import { SitePageView } from "@/components/sections/site-page";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";

const page = getPage("/services");

export const metadata = pageMetadata(page);

export default function ServicesPage() {
  return <SitePageView page={page} />;
}
