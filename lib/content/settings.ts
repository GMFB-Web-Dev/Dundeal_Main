import type { ContentLink, SiteSettings } from "./schema";
import { photos } from "./local-media";

export const links = {
  home: { label: "Home", href: "/" },
  about: { label: "About", href: "/about-us" },
  aboutUs: { label: "About Us", href: "/about-us" },
  services: { label: "Services", href: "/services" },
  ourServices: { label: "Our Services", href: "/services" },
  contact: { label: "Contact", href: "/contact-us" },
  contactUs: { label: "Contact Us", href: "/contact-us#enquiry" },
} satisfies Record<string, ContentLink>;

export const settings = {
  name: "Dundeal Building",
  description: "Dundeal Building provides residential building services across Hawke’s Bay, including new builds, renovations, decks, fencing and outdoor living projects.",
  navigation: [links.about, links.services, links.contact],
  footerNavigation: [links.home, links.about, links.services, links.contact],
  footerCredit: { year: 2026, name: "GMFB Ltd.", url: "https://www.gmfb.co.nz/" },
  facebook: "https://www.facebook.com/DundealBuildingLtd/",
  contact: {
    eyebrow: "Contact Us",
    title: "Start Your Build",
    intro: "Have a project in mind? Get in touch with Dundeal Building to discuss your plans, ask questions and take the next step with confidence.",
    email: "dundealbuilding@gmail.com",
    phone: "+6421906622",
    phoneLabel: "021 906 622",
    area: "Hawke’s Bay",
    mapUrl: "https://maps.app.goo.gl/fjU1aor65sfW4cxD8",
    mapImage: photos.areaMap,
    hours: [{
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "07:00",
      closes: "18:00",
    }],
  },
  proof: [
    { icon: "client", label: "Client Focused Service" },
    { icon: "area", label: "Hawke’s Bay" },
    { icon: "years", label: "17 Years in Business" },
    { icon: "workmanship", label: "Quality Workmanship" },
  ],
  values: {
    eyebrow: "Our Values",
    title: "Built On Trust,\nGuided By Experience",
    items: [
      { title: "Practical Guidance", description: "Clear advice helps clients choose plans, colours, finishes and key site details with confidence daily." },
      { title: "Small Details Matter", description: "We notice the little touches that make every build more practical, finished and easier for the client." },
      { title: "Built Around People", description: "Clients are understood properly, so the build feels personal, clear and easier to manage from day one." },
      { title: "Steady Site Leadership", description: "Experienced builders guide each job, keeping the work moving smoothly and the standards high each day." },
    ],
  },
  credentials: {
    eyebrow: "Qualified Building Team",
    title: "Licensed To Build",
    intro: "Dundeal Building is backed by LBP credentials, giving clients confidence that their project is handled by a team with the right building knowledge, site experience and practical standards. With years on the tools and a hands on approach, the team focuses on quality workmanship, clear guidance and building work completed properly from start to finish.",
  },
} satisfies SiteSettings;
