import "server-only";

import type { PagePath } from "./routes";
import type { SitePage } from "./schema";
import { home } from "./pages/home";
import { about } from "./pages/about";
import { servicesPage } from "./pages/services";
import { newBuilds } from "./pages/new-builds";
import { contact } from "./pages/contact";

export { settings } from "./settings";
export { services, enquiryOptions } from "./services";

const pages: Record<PagePath, SitePage> = {
  "/": home,
  "/about-us": about,
  "/services": servicesPage,
  "/new-builds": newBuilds,
  "/contact-us": contact,
};

export function getPage(path: PagePath) {
  return pages[path];
}
