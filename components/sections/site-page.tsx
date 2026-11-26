import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { settings, services } from "@/lib/content";
import type { ContentBlock, SitePage } from "@/lib/content/schema";
import { StructuredData } from "@/lib/seo/structured-data";
import { Team, Mission, Credentials } from "./about-sections";
import { Contact } from "./contact";
import { Gallery } from "./gallery";
import { Hero } from "./hero";
import { ServiceCards } from "./service-cards";
import { SplitFeature } from "./split-feature";
import { Testimonials } from "./testimonials";
import { Values } from "./values";

function PageSection({ block }: { block: ContentBlock }) {
  switch (block.blockType) {
    case "split": return <SplitFeature block={block} />;
    case "serviceCards": return <ServiceCards block={block} services={services} />;
    case "values": return <Values content={settings.values} cta={block.cta} />;
    case "gallery": return <Gallery gallery={block} />;
    case "team": return <Team block={block} />;
    case "mission": return <Mission block={block} />;
    case "credentials": return <Credentials content={settings.credentials} />;
    case "testimonials": return <Testimonials block={block} />;
    case "contact": return <Contact block={block} content={settings.contact} />;
  }
}

export function SitePageView({ page }: { page: SitePage }) {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar path={page.path} items={settings.navigation}
        serviceItems={services.map(({ href, title }) => ({ href, label: title }))}
        phone={settings.contact.phone} phoneLabel={settings.contact.phoneLabel} />
      <main id="main-content" data-route={page.path}>
        <Hero page={page} proof={settings.proof} />
        {page.blocks.map((block, index) => <PageSection block={block} key={block.blockType + "-" + index} />)}
      </main>
      <Footer path={page.path} settings={settings} />
      <StructuredData page={page} />
    </>
  );
}
