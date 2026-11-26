import type { ContentLink, SiteSettings } from "@/lib/content/schema";
import { AssetIcon } from "@/components/ui/asset-icon";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";

export function Values({ content, cta }: { content: SiteSettings["values"]; cta?: ContentLink }) {
  return (
    <section className="section-space">
      <div className="site-container values-layout">
        <div className="values-heading">
          <SectionHeading eyebrow={content.eyebrow} title={content.title} align="right" uppercase={false} />
        </div>
        <div>
          <ul className="values-grid">
            {content.items.map(({ title, description }) => (
              <li key={title}>
                <AssetIcon name="value" />
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
          {cta && <div className="mt-8"><ButtonLink {...cta} /></div>}
        </div>
      </div>
    </section>
  );
}
