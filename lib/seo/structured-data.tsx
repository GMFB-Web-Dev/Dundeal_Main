import { settings } from "@/lib/content";
import type { SitePage } from "@/lib/content/schema";
import { absoluteUrl, isProductionDeployment } from "./origin";

const breadcrumbLabels = {
  "/about-us": "About Us",
  "/services": "Services",
  "/new-builds": "New Builds",
  "/contact-us": "Contact Us",
} as const;

function escapeJson(data: object) {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

export function StructuredData({ page }: { page: SitePage }) {
  if (!isProductionDeployment || page.seo?.noIndex) return null;

  const organisationId = absoluteUrl("/#organisation");
  const { contact, facebook } = settings;
  const graph: object[] = [];

  if (page.path === "/") {
    graph.push({
      "@type": "Organization",
      "@id": organisationId,
      name: settings.name,
      url: absoluteUrl("/"),
      logo: absoluteUrl("/brand/dundeal-logo.png"),
      description: settings.description,
      telephone: contact.phone,
      email: contact.email,
      areaServed: { "@type": "AdministrativeArea", name: contact.area },
      sameAs: facebook ? [facebook] : undefined,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Enquiries",
        telephone: contact.phone,
        email: contact.email,
        hoursAvailable: contact.hours?.map(({ days, opens, closes }) => ({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: days.map((day) => "https://schema.org/" + day),
          opens,
          closes,
        })),
      },
    }, {
      "@type": "WebSite",
      "@id": absoluteUrl("/#website"),
      name: settings.name,
      url: absoluteUrl("/"),
      inLanguage: "en-NZ",
      publisher: { "@id": organisationId },
    });
  } else {
    const paths = page.path === "/new-builds" ? ["/services", page.path] as const : [page.path];
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        ...paths.map((path, index) => ({
          "@type": "ListItem",
          position: index + 2,
          name: breadcrumbLabels[path],
          item: absoluteUrl(path),
        })),
      ],
    });
  }

  if (page.path === "/new-builds") {
    graph.push({
      "@type": "Service",
      name: "New Builds",
      serviceType: "Residential construction",
      description: page.hero.intro,
      url: absoluteUrl(page.path),
      provider: { "@id": organisationId },
      areaServed: { "@type": "AdministrativeArea", name: contact.area },
    });
  }

  return <script type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: escapeJson({ "@context": "https://schema.org", "@graph": graph }) }} />;
}
