import type { CSSProperties } from "react";
import Image from "next/image";
import type { SitePage, SiteSettings } from "@/lib/content/schema";
import { ButtonLink } from "@/components/ui/button-link";
import { SiteImage } from "@/components/ui/site-image";

const heroTreatment = {
  "/": { opacity: 0.26, position: "center" },
  "/about-us": { opacity: 0.19, position: "center bottom" },
  "/services": { opacity: 0.3, position: "center" },
  "/new-builds": { opacity: 0.26, position: "center" },
  "/contact-us": { opacity: 0.3, position: "center" },
} satisfies Record<SitePage["path"], { opacity: number; position: string }>;

function ProofStrip({ items }: { items: SiteSettings["proof"] }) {
  return (
    <div className="proof-strip">
      <ul className="proof-grid">
        {items.map(({ icon, label }) => (
          <li key={icon}>
            <Image src={"/icons/proof-" + icon + ".webp"} alt="" width={56} height={56} />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Hero({ page, proof }: { page: SitePage; proof: SiteSettings["proof"] }) {
  const { heading, intro, image, actions } = page.hero;
  const isContact = page.path === "/contact-us";
  const { opacity, position } = heroTreatment[page.path];

  return (
    <section className={"hero" + (isContact ? " hero--compact" : "")}
      style={{ "--hero-opacity": opacity } as CSSProperties}>
      <div className="hero-photo">
        <SiteImage image={image} sizes="100vw" decorative eager position={position} />
      </div>
      <div className="site-container hero-inner">
        <div className="hero-copy">
          <h1>{heading}</h1>
          <p>{intro}</p>
        </div>
        <div className="hero-actions">
          {actions.map((action) => <ButtonLink key={action.href} {...action} />)}
        </div>
      </div>
      {!isContact && <ProofStrip items={proof} />}
    </section>
  );
}
