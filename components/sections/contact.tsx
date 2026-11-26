import type { SectionBlock, SiteSettings } from "@/lib/content/schema";
import { enquiryOptions } from "@/lib/content";
import { getContactConfig } from "@/lib/contact/config";
import { AssetIcon } from "@/components/ui/asset-icon";
import { SectionHeading } from "@/components/ui/section-heading";
import { SiteImage } from "@/components/ui/site-image";
import { ContactForm } from "@/components/forms/contact-form";

export function Contact({ block, content }: {
  block: SectionBlock<"contact">;
  content: SiteSettings["contact"];
}) {
  const { layout } = block;
  const items = [
    { label: "Email", icon: "email", href: "mailto:" + content.email, text: content.email },
    { label: "Phone", icon: "phone", href: "tel:" + content.phone, text: content.phoneLabel },
    { label: "Area", icon: "location", href: content.mapUrl, text: content.area },
  ] as const;

  return (
    <section className="contact-section">
      <div className="site-container contact-intro">
        <div className="contact-heading">
          <SectionHeading eyebrow={content.eyebrow} title={content.title} />
          <p>{content.intro}</p>
        </div>
        <ul className="contact-methods">
          {items.map(({ label, icon, href, text }) => (
            <li key={label}>
              <AssetIcon name={icon} />
              <h3>{label}</h3>
              <a href={href}>{text}</a>
            </li>
          ))}
        </ul>
      </div>
      {layout !== "details" && (
        <div className={"site-container contact-enquiry contact-enquiry--" + layout} id="enquiry">
          <ContactForm options={enquiryOptions()} siteKey={getContactConfig()?.siteKey ?? null} />
          <a className="contact-map" href={content.mapUrl} aria-label="Open the Hawke’s Bay map in Google Maps">
            <SiteImage image={content.mapImage} sizes={layout === "side-by-side"
              ? "(max-width: 59.99rem) 92vw, (max-width: 90rem) 44vw, 616px"
              : "(max-width: 90rem) 92vw, 1312px"} />
          </a>
        </div>
      )}
    </section>
  );
}
