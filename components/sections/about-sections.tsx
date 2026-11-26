import Image from "next/image";
import type { SectionBlock, SiteSettings } from "@/lib/content/schema";
import { SectionHeading } from "@/components/ui/section-heading";
import { SiteImage } from "@/components/ui/site-image";

export function Team({ block }: { block: SectionBlock<"team"> }) {
  return (
    <section className="section-space team">
      <div className="site-container">
        <div className="team-copy">
          <SectionHeading eyebrow={block.eyebrow} title={block.title} align="right" uppercase={false} />
          <p>{block.intro}</p>
        </div>
        <div className="team-photo">
          <SiteImage image={block.image} sizes="(max-width: 90rem) 92vw, 1312px" />
        </div>
      </div>
    </section>
  );
}

export function Mission({ block }: { block: SectionBlock<"mission"> }) {
  return (
    <section className="section-space">
      <div className="site-container mission-layout">
        <SectionHeading eyebrow={block.eyebrow} title={block.title} italic line={false} />
        <p>{block.intro}</p>
        <div className="mission-photo">
          <SiteImage image={block.image} sizes="(max-width: 59.99rem) 92vw, (max-width: 90rem) 41vw, 550px" />
        </div>
      </div>
    </section>
  );
}

export function Credentials({ content }: { content: SiteSettings["credentials"] }) {
  return (
    <section className="section-space">
      <div className="site-container credentials-layout">
        <SectionHeading eyebrow={content.eyebrow} title={content.title} italic />
        <p>{content.intro}</p>
        <Image
          src="/brand/lbp.png"
          width={164}
          height={168}
          alt="Licensed Building Practitioner — Building Confidence"
          className="credentials-badge"
        />
      </div>
    </section>
  );
}
