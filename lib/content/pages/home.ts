import { photos } from "../local-media";
import { links, settings } from "../settings";
import type { SitePage } from "../schema";

export const home = {
  path: "/",
  title: "Dundeal Building | Hawke’s Bay Residential Builders",
  description: settings.description,
  hero: {
    heading: "Built Properly Across Hawke’s Bay",
    intro: "Dundeal Building delivers new builds, renovations and outdoor living projects with hands on experience, practical guidance and quality workmanship from start to finish.",
    image: photos.homeHero,
    actions: [links.aboutUs, links.ourServices],
  },
  blocks: [
    {
      blockType: "split",
      eyebrow: "About Us",
      title: "About Dundeal Building",
      paragraphs: [
        "Dundeal Building is a hands on building company proudly servicing Hawke’s Bay. Led by Sam, who brings 23 years of experience and 17 years in business, the team is built on trust, quality workmanship and strong client care. With long standing builders including Kaylin, Jake and Sammy, clients are supported by an experienced team who care about doing the job properly.",
        "Every project is matched with the right builder, helping clients feel comfortable from planning through to colours, finishes and final details. Our mission is to guide every client with honesty, skill and care, going the extra mile to deliver work they are proud of.",
      ],
      image: photos.newBuildsHero,
      imageSide: "right",
      cta: links.aboutUs,
    },
    {
      blockType: "serviceCards",
      eyebrow: "Our Services",
      title: "Done Properly",
    },
    { blockType: "values", cta: links.contactUs },
    {
      blockType: "gallery",
      ariaLabel: "Dundeal Building projects",
      heading: { eyebrow: "Our Work", title: "Projects" },
      images: [photos.homeTimber, photos.homeModern, photos.gatedHome],
    },
    {
      blockType: "testimonials",
      visible: false,
      heading: { eyebrow: "Testimonials", title: "In Their Words" },
      items: [],
    },
    { blockType: "contact", layout: "side-by-side" },
  ],
} satisfies SitePage;
