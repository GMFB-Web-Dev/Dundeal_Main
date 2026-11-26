import type { SectionBlock, Service } from "@/lib/content/schema";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { SiteImage } from "@/components/ui/site-image";

export function ServiceCards({ block, services }: { block: SectionBlock<"serviceCards">; services: Service[] }) {
  return (
    <section className="section-space service-section" id="services">
      <div className="site-container">
        <SectionHeading eyebrow={block.eyebrow} title={block.title} align="right" />
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.key}>
              <div className="service-card-image">
                <SiteImage image={service.card.image} sizes="(max-width: 59.99rem) 92vw, (max-width: 90rem) 29vw, 380px" />
              </div>
              <div className="service-card-body">
                <h3>{service.title}</h3>
                <p>{service.card.summary}</p>
                <ButtonLink label="Learn More" href={service.href} accessibleLabel={"Learn more about " + service.title} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
