import type { Service } from "./schema";
import { photos } from "./local-media";

export const services = [
  {
    key: "new-builds",
    title: "New Builds",
    href: "/new-builds",
    card: {
      summary: "Complete new home builds across Hawke’s Bay, managed from first planning through to final handover with real care.",
      image: photos.newBuildCard,
    },
    sortOrder: 1,
    acceptEnquiries: true,
  },
  {
    key: "renovations",
    title: "Renovations",
    href: "/services#renovations",
    card: {
      summary: "Renovations and alterations that improve how your home works, with clear guidance and a quality finish throughout.",
      image: photos.renovationCard,
    },
    sortOrder: 2,
    acceptEnquiries: true,
  },
  {
    key: "outdoor-living",
    title: "Outdoor Living",
    href: "/services#outdoor-living",
    card: {
      summary: "Decks, fences, retaining walls and outdoor structures built to make your Hawke’s Bay property more usable outside.",
      image: photos.outdoorCard,
    },
    sortOrder: 3,
    acceptEnquiries: true,
  },
] satisfies Service[];

export function enquiryOptions() {
  return services
    .filter((service) => service.acceptEnquiries)
    .map(({ key, title }) => ({ key, title }));
}
