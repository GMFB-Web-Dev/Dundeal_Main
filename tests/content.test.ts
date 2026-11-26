import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";
import { home } from "../lib/content/pages/home";
import { about } from "../lib/content/pages/about";
import { servicesPage } from "../lib/content/pages/services";
import { newBuilds } from "../lib/content/pages/new-builds";
import { contact } from "../lib/content/pages/contact";
import { pagePaths } from "../lib/content/routes";
import { siteContentSchemas } from "../lib/content/schema";
import { enquiryOptions, services } from "../lib/content/services";
import { settings } from "../lib/content/settings";
import { photos } from "../lib/content/local-media";

test("approved content covers each route and uses valid local records", () => {
  const pages = [home, about, servicesPage, newBuilds, contact].map((page) => siteContentSchemas.page.parse(page));
  assert.deepEqual(pages.map(({ path }) => path), [...pagePaths]);
  assert.equal(siteContentSchemas.settings.safeParse(settings).success, true);
  assert.equal(services.every((service) => siteContentSchemas.service.safeParse(service).success), true);
  assert.equal(enquiryOptions().length, 3);

  for (const page of pages) {
    for (const block of page.blocks) {
      if (block.blockType === "gallery") {
        assert.equal(new Set(block.images.map(({ src }) => src)).size, block.images.length);
      }
      if (block.blockType === "testimonials") {
        assert.equal(block.visible, false);
        assert.deepEqual(block.items, []);
      }
    }
  }
});

test("photo references are served from permanent local assets", async () => {
  for (const { src } of Object.values(photos)) {
    assert.match(src, /^\/photos\/[a-z-]+\.webp$/);
    await access("public" + src);
  }
});
