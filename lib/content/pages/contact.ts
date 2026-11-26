import { photos } from "../local-media";
import { links } from "../settings";
import type { SitePage } from "../schema";

export const contact = {
  path: "/contact-us",
  title: "Contact Dundeal Building | Hawke’s Bay Builders",
  description: "Contact Dundeal Building to discuss a new build, renovation or outdoor living project with experienced residential builders across Hawke’s Bay.",
  hero: {
    heading: "Let’s Discuss Your Next Building Project",
    intro: "Ready to discuss a home build, renovation or outdoor project? Contact Dundeal Building for practical guidance, honest advice and experienced support across Hawke’s Bay.",
    image: photos.contactHero,
    actions: [links.aboutUs, links.ourServices],
  },
  blocks: [{ blockType: "contact", layout: "stacked" }],
} satisfies SitePage;
