export const pagePaths = ["/", "/about-us", "/services", "/new-builds", "/contact-us"] as const;

export type PagePath = (typeof pagePaths)[number];

export const linkTargets = [
  ...pagePaths,
  "/#services",
  "/#enquiry",
  "/services#renovations",
  "/services#outdoor-living",
  "/contact-us#enquiry",
] as const;

export const serviceKeys = ["new-builds", "renovations", "outdoor-living"] as const;
