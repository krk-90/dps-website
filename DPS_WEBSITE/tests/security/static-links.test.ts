import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { galleryItems } from "../../src/data/gallery";

const outputDirectory = join(process.cwd(), "out");
const exportedRoutes = [
  "/",
  "/gallery/",
  "/contact/",
  ...galleryItems.map((item) => `/gallery/${item.slug}/`),
];

async function readExportedPage(route: string) {
  const routeDirectory = route === "/" ? "" : route.replace(/^\/|\/$/g, "");
  return readFile(join(outputDirectory, routeDirectory, "index.html"), "utf8");
}

describe("static-link security", () => {
  it("uses only safe protocols in rendered links", async () => {
    for (const route of exportedRoutes) {
      const html = await readExportedPage(route);
      const anchors = [...html.matchAll(/<a\b[^>]*>/gi)].map(([anchor]) => anchor);

      for (const anchor of anchors) {
        const href = /\bhref=(["'])(.*?)\1/i.exec(anchor)?.[2];
        if (!href || href.startsWith("/") || href.startsWith("#")) continue;

        const protocol = new URL(href.replace(/&amp;/g, "&")).protocol;
        expect(["https:", "mailto:", "tel:"]).toContain(protocol);
      }
    }
  });

  it("protects any links that open a new tab", async () => {
    for (const route of exportedRoutes) {
      const html = await readExportedPage(route);
      const anchors = [...html.matchAll(/<a\b[^>]*>/gi)].map(([anchor]) => anchor);
      const newTabLinks = anchors.filter((anchor) => /\btarget=(["'])_blank\1/i.test(anchor));

      for (const anchor of newTabLinks) {
        expect(anchor).toMatch(/\brel=(["'])[^"']*\bnoopener\b[^"']*\1/i);
      }
    }
  });
});
