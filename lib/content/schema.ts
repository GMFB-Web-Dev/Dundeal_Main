import { z } from "zod";
import { linkTargets, pagePaths, serviceKeys } from "./routes";

const heading = z.string().trim().min(1).max(160);
const paragraph = z.string().trim().min(1).max(2500);
export const emailAddress = z.email().max(254);

const httpsUrl = z.url({ protocol: /^https$/ }).refine((value) => {
  const url = new URL(value);
  return !url.username && !url.password;
}, "Use an HTTPS URL without credentials");

export const linkSchema = z.object({ label: heading, href: z.enum(linkTargets) });

export const focalSchema = z.object({
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
});

export const siteImageSchema = z.object({
  src: z.string().min(1),
  alt: z.string().max(300),
  width: z.number().int().positive().max(16000),
  height: z.number().int().positive().max(16000),
  focal: focalSchema.optional(),
});

export const sectionId = z.enum(["renovations", "outdoor-living"]);
const sectionHeading = z.object({ eyebrow: heading, title: heading });
const hoursSchema = z.object({
  days: z.array(z.enum(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]))
    .min(1).max(7),
  opens: z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/),
  closes: z.string().regex(/^(?:[01]\d|2[0-3]):[0-5]\d$/),
});


const seo = z.object({
  title: heading.optional(),
  description: z.string().trim().min(1).max(320).optional(),
  image: siteImageSchema.optional(),
  noIndex: z.boolean().optional(),
});

const block = z.discriminatedUnion("blockType", [
  sectionHeading.extend({
    blockType: z.literal("split"),
    paragraphs: z.array(paragraph).min(1).max(10),
    inclusions: z.array(heading).min(1).max(24).optional(),
    closing: paragraph.optional(),
    image: siteImageSchema,
    imageSide: z.enum(["left", "right"]),
    anchor: sectionId.optional(),
    cta: linkSchema.optional(),
  }),
  sectionHeading.extend({ blockType: z.literal("serviceCards") }),
  z.object({ blockType: z.literal("values"), cta: linkSchema.optional() }),
  z.object({
    blockType: z.literal("gallery"),
    ariaLabel: heading,
    heading: sectionHeading.optional(),
    images: z.array(siteImageSchema).max(30),
  }),
  z.object({
    blockType: z.literal("testimonials"),
    visible: z.boolean().default(false),
    heading: sectionHeading.optional(),
    items: z.array(z.object({
      author: heading,
      quote: paragraph,
      rating: z.number().int().min(1).max(5).optional(),
    })).max(12).default([]),
  }),
  sectionHeading.extend({ blockType: z.literal("team"), intro: paragraph, image: siteImageSchema }),
  sectionHeading.extend({ blockType: z.literal("mission"), intro: paragraph, image: siteImageSchema }),
  z.object({ blockType: z.literal("credentials") }),
  z.object({
    blockType: z.literal("contact"),
    layout: z.enum(["details", "side-by-side", "stacked"]),
  }),
]);

const page = z.object({
  path: z.enum(pagePaths),
  title: heading,
  description: z.string().trim().min(1).max(320),
  updatedAt: z.iso.datetime({ offset: true }).optional(),
  hero: z.object({
    heading,
    intro: paragraph,
    image: siteImageSchema,
    actions: z.array(linkSchema).max(2),
  }),
  blocks: z.array(block).max(30),
  seo: seo.optional(),
});

const settings = z.object({
  name: heading,
  description: paragraph,
  contact: sectionHeading.extend({
    intro: paragraph,
    email: emailAddress,
    phone: z.string().regex(/^\+[1-9]\d{6,14}$/),
    phoneLabel: heading,
    area: heading,
    mapUrl: httpsUrl,
    mapImage: siteImageSchema,
    hours: z.array(hoursSchema).max(7).optional(),
  }),
  facebook: httpsUrl.optional(),
  navigation: z.array(linkSchema).max(8),
  footerNavigation: z.array(linkSchema).max(8),
  footerCredit: z.object({ year: z.number().int().min(2000).max(2100), name: heading, url: httpsUrl }),
  proof: z.array(z.object({
    icon: z.enum(["client", "area", "years", "workmanship"]),
    label: heading,
  })).max(4),
  values: sectionHeading.extend({
    items: z.array(z.object({ title: heading, description: paragraph })).max(8),
  }),
  credentials: sectionHeading.extend({ intro: paragraph }),
});

const service = z.object({
  key: z.enum(serviceKeys),
  title: heading,
  href: z.enum(["/new-builds", "/services#renovations", "/services#outdoor-living"]),
  sortOrder: z.number().int().min(0).max(9999),
  card: z.object({ summary: paragraph, image: siteImageSchema }),
  acceptEnquiries: z.boolean().default(true),
});

export const siteContentSchemas = { block, page, settings, service };
export type SiteImage = z.infer<typeof siteImageSchema>;
export type SitePage = z.infer<typeof siteContentSchemas.page>;
export type SiteSettings = z.infer<typeof siteContentSchemas.settings>;
export type Service = z.infer<typeof siteContentSchemas.service>;
export type ContentBlock = z.infer<typeof siteContentSchemas.block>;
export type SectionBlock<T extends ContentBlock["blockType"]> = Extract<ContentBlock, { blockType: T }>;
export type ContentLink = z.infer<typeof linkSchema>;
