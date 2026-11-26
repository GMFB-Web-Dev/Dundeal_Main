import type { SectionBlock } from "@/lib/content/schema";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { SiteImage } from "@/components/ui/site-image";

export function SplitFeature({ block }: { block: SectionBlock<"split"> }) {
  return (
    <section className="section-space" id={block.anchor}>
      <div className={"site-container split-feature" + (block.imageSide === "left" ? " split-feature--reversed" : "")}>
        <div className="split-copy">
          <SectionHeading eyebrow={block.eyebrow} title={block.title} />
          <div className="split-text">
            {block.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {block.inclusions && (
              <div>
                <p className="mb-2">This service includes:</p>
                <ul className="list-disc pl-6">
                  {block.inclusions.map((inclusion) => <li key={inclusion}>{inclusion}</li>)}
                </ul>
              </div>
            )}
            {block.closing && <p>{block.closing}</p>}
          </div>
          {block.cta && <ButtonLink {...block.cta} />}
        </div>
        <div className="split-photo">
          <SiteImage image={block.image} sizes="(max-width: 59.99rem) 92vw, (max-width: 90rem) 44vw, 616px" />
        </div>
      </div>
    </section>
  );
}
