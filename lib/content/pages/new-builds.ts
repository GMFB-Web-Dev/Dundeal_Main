import { photos } from "../local-media";
import { links } from "../settings";
import type { SitePage } from "../schema";

export const newBuilds = {
  path: "/new-builds",
  title: "New Home Builders Hawke’s Bay | Dundeal Building",
  description: "Build a new home in Hawke’s Bay with Dundeal Building. Complete residential construction managed from planning and pricing through to completion and handover.",
  hero: {
    heading: "Homes Built From Plans",
    intro: "Complete new homes across Hawke’s Bay, carefully managed from the early planning stages through construction to final handover.",
    image: photos.newBuildsHero,
    actions: [links.services, links.contactUs],
  },
  blocks: [
    {
      blockType: "split",
      eyebrow: "New Builds",
      title: "From Plans To Handover",
      paragraphs: [
        "Each new build begins with meetings to confirm the plans, site conditions, budget and exact scope of work. The quotation clearly separates key trades and project areas, including plumbing, electrical work, roofing, windows, flooring, kitchens and fixtures, while allowances can be included for items selected later.",
        "Optional work such as drainage, concrete, fencing, lawns and other exterior features can also be added, creating either a complete turnkey build or a package tailored to the project.",
        "Once construction begins, the team coordinates foundations, framing, roofing, cladding, services, insulation, interior linings, cabinetry, flooring and finishing work. Inspections and compliance requirements are organised throughout the build before the home progresses through final checks and Code Compliance.",
      ],
      image: photos.plansToHandover,
      imageSide: "right",
    },
    {
      blockType: "split",
      eyebrow: "Complete Build Service",
      title: "The Right Builder For The Job",
      paragraphs: [
        "Before work begins, Dundeal takes time to understand the client, the plans and how they prefer to communicate. The project is then assigned to an experienced builder whose personality, working style and strengths suit the client and the type of home being built.",
        "That builder remains closely involved on site, coordinates their apprentice and works directly with the required trades as construction progresses. Sam continues overseeing the wider project, while the site builder manages day-to-day details, answers questions and keeps decisions moving.",
        "Clients also receive help with practical selections such as flooring, fixtures, colours and finishes, giving them familiar support throughout the build without having to deal with a different person at every stage.",
      ],
      image: photos.contactHero,
      imageSide: "left",
    },
    {
      blockType: "gallery",
      ariaLabel: "New build projects",
      heading: { eyebrow: "Our Work", title: "Projects" },
      images: [photos.servicesHero, photos.newBuildsHero, photos.gatedHome, photos.timberFraming],
    },
    { blockType: "contact", layout: "details" },
  ],
} satisfies SitePage;
