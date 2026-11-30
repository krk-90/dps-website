import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { galleryItems } from "../../src/data/gallery";
import { merchant } from "../../src/lib/merchant";

const outputDirectory = join(process.cwd(), "out");

async function readExportedPage(route: string) {
  const routeDirectory = route === "/" ? "" : route.replace(/^\/|\/$/g, "");
  return readFile(join(outputDirectory, routeDirectory, "index.html"), "utf8");
}

describe("static route output", () => {
  it("exports the branded not-found page with routes back to the site", async () => {
    const notFound = await readFile(join(outputDirectory, "404.html"), "utf8");

    expect(notFound).toContain("not-found-page");
    expect(notFound).toContain('href="/gallery/"');
    expect(notFound).toContain('href="/"');
  });

  it("exports the home, gallery, and contact pages with their primary links", async () => {
    const [home, gallery, contact] = await Promise.all([
      readExportedPage("/"),
      readExportedPage("/gallery/"),
      readExportedPage("/contact/"),
    ]);

    expect(home).toContain('href="/gallery/"');
    expect(home).toContain('href="/contact/"');
    expect(gallery).toContain(galleryItems[0].alt);
    expect(contact).toContain(`href="mailto:${merchant.email}?subject=`);
    expect(contact).toContain(`href="tel:${merchant.phoneHref}"`);
    expect(contact).toContain(`href="${merchant.website}" target="_blank" rel="noopener noreferrer"`);
    expect(contact).toContain('href="https://www.google.com/maps/search/?api=1&amp;query=');
  });

  it.each(galleryItems)("exports the detail route for $slug", async (item) => {
    const [listing, detail] = await Promise.all([
      readExportedPage("/gallery/"),
      readExportedPage(`/gallery/${item.slug}/`),
    ]);

    expect(listing).toContain(`/gallery/${item.slug}/`);
    expect(detail).toContain(item.title.en);
    expect(detail).toContain(item.alt);
    expect(detail).toContain(item.description.te);
  });
});
