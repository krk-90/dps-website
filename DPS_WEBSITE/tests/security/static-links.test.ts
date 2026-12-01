import { readdir, readFile } from "node:fs/promises";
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

async function listFiles(directory: string): Promise<string[]> {
  const entries = await readdir(directory, { withFileTypes: true });
  const nestedFiles = await Promise.all(
    entries.map((entry) => {
      const path = join(directory, entry.name);
      return entry.isDirectory() ? listFiles(path) : [path];
    }),
  );
  return nestedFiles.flat();
}

describe("static-link security", () => {
  it("does not publish image provider URLs or Cloudinary credentials", async () => {
    const files = await listFiles(outputDirectory);
    const textFiles = files.filter((file) => /\.(?:html|js|css|txt|json|map)$/i.test(file));

    for (const file of textFiles) {
      const content = await readFile(file, "utf8");
      expect(content).not.toMatch(/res\.cloudinary\.com|images\.unsplash\.com|cloudinary:\/\/|CLOUDINARY_URL|CLOUDINARY_AUTH_TOKEN_KEY|__cld_token__|api_secret|hmac=/i);
    }
  });

  it("exports the gallery images as local assets", async () => {
    for (const item of galleryItems) {
      const imagePaths = [item.image, ...item.images.map((image) => image.src)];
      for (const imagePath of imagePaths) {
        const image = await readFile(join(outputDirectory, imagePath.slice(1)));
        expect(image.byteLength).toBeGreaterThan(0);
      }
    }
  });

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
