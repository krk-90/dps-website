import { describe, expect, it } from "vitest";
import { galleryItems } from "../../src/data/gallery";

describe("gallery data", () => {
  it("uses unique, URL-safe slugs for detail routes", () => {
    const slugs = galleryItems.map((item) => item.slug);

    expect(slugs.length).toBeGreaterThan(0);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
  });

  it("uses only local gallery asset paths", () => {
    for (const item of galleryItems) {
      expect(item.image).toMatch(/^\/gallery\/[a-z0-9-]+\.(?:jpg|avif)$/);

      for (const image of item.images) {
        expect(image.src).toMatch(/^\/gallery\/[a-z0-9-]+\.(?:jpg|avif)$/);
      }
    }
  });

  it("keeps only the Kathina robe offering entry and its photos", () => {
    const item = galleryItems.find((galleryItem) => galleryItem.slug === "a-moment-of-stillness");

    expect(galleryItems).toHaveLength(1);
    expect(item).toBeDefined();
    expect(item?.title.te).toBe("కటిన చివర దాన");
    expect(item?.image).toBe("/gallery/kathina-pooja.jpg");
    expect(item?.images.map((image) => image.src)).toEqual([
      "/gallery/kathina-pooja-1.jpg",
      "/gallery/kathina-pooja-2.jpg",
    ]);
  });

  it("provides bilingual copy and accessible image descriptions", () => {
    for (const item of galleryItems) {
      expect(item.image.trim()).not.toBe("");
      expect(item.alt.trim()).not.toBe("");
      expect(item.title.en.trim()).not.toBe("");
      expect(item.title.te.trim()).not.toBe("");
      expect(item.description.en.trim()).not.toBe("");
      expect(item.description.te.trim()).not.toBe("");
      expect(item.category.en.trim()).not.toBe("");
      expect(item.category.te.trim()).not.toBe("");
      expect(Array.isArray(item.images)).toBe(true);

      for (const image of item.images) {
        expect(image.src.trim()).not.toBe("");
        expect(image.alt.trim()).not.toBe("");
      }
    }
  });
});
