import { photos } from "../local-media";
import { links } from "../settings";
import type { SitePage } from "../schema";

export const servicesPage = {
  path: "/services",
  title: "Dundeal Building Services | Hawke’s Bay Builders",
  description: "Explore Dundeal Building services across Hawke’s Bay, including new builds, renovations, decks, fencing, retaining walls, pole sheds and outdoor projects.",
  hero: {
    heading: "Complete Services For Your Home",
    intro: "From new builds and renovations to outdoor living, Dundeal Building provides clear guidance, hands on support and quality workmanship across Hawke’s Bay local projects.",
    image: photos.servicesHero,
    actions: [links.aboutUs, links.contactUs],
  },
  blocks: [
    {
      blockType: "split",
      eyebrow: "New Builds",
      title: "New Homes Built Better",
      paragraphs: [
        "From the first conversation through to final handover, Dundeal Building manages every stage of your new home with care, experience and practical guidance. The team delivers complete new builds across Hawke’s Bay, helping with planning, materials, colours, finishes and site decisions while maintaining clear communication, quality workmanship and a smooth process too.",
      ],
      image: photos.serviceTrusses,
      imageSide: "right",
      cta: { label: "Learn More", href: "/new-builds" },
    },
    {
      blockType: "split",
      eyebrow: "Renovations",
      title: "Renovations Done Right",
      paragraphs: [
        "Dundeal Building starts by assessing the existing home, reviewing the proposed changes and confirming the scope of work. Depending on the project, the team can manage demolition, structural alterations, framing, trade coordination, new windows and doors, interior linings, cabinetry and final finishes.",
      ],
      inclusions: [
        "Layout Changes", "Home Extensions", "Kitchen Renovations", "Bathroom Renovations",
        "Structural Alterations", "Interior Upgrades", "Exterior Upgrades",
      ],
      closing: "From the initial site visit through to completion, each stage is organised in the correct order, with builders and trades coordinated through construction, finishing, final checks and handover.",
      image: photos.renovationSink,
      imageSide: "left",
      anchor: "renovations",
    },
    {
      blockType: "gallery",
      ariaLabel: "Renovation photos",
      images: [photos.bathroomVanity, photos.renovatedLounge, photos.renovationSink, photos.charcoalBathroom],
    },
    {
      blockType: "split",
      eyebrow: "Outdoor Living",
      title: "Crafted Outdoor Spaces",
      paragraphs: [
        "A well-planned outdoor area starts with understanding how the space will be used, the site levels, access points, boundaries and surrounding landscape. Work may involve foundations, posts, framing, drainage, steps, balustrades and connections to the existing home.",
      ],
      inclusions: [
        "Decks", "Fencing", "Retaining Walls", "Pergolas", "Pole Sheds", "Outdoor Structures", "General Site Works",
      ],
      closing: "Each feature is constructed to suit the property, with materials and layouts selected for regular outdoor use, weather exposure and a natural connection between the home and surrounding space.",
      image: photos.aboutHero,
      imageSide: "right",
      anchor: "outdoor-living",
    },
    {
      blockType: "gallery",
      ariaLabel: "Outdoor living photos",
      images: [photos.outdoorDeck, photos.gableBuild, photos.outdoorCard, photos.outdoorTimber],
    },
    { blockType: "credentials" },
    { blockType: "contact", layout: "details" },
  ],
} satisfies SitePage;
