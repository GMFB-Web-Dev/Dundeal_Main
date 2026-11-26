import { SitePageView } from "@/components/sections/site-page";
import { getPage } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";

const page = getPage("/new-builds");

export const metadata = pageMetadata(page);

export default function NewBuildsPage() {
  return <SitePageView page={page} />;
}
