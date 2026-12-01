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
      expect(item.image).toMatch(/^\/gallery-generated\/[a-z0-9-]+\.(?:jpg|avif)$/);

      for (const image of item.images) {
        expect(image.src).toMatch(/^\/gallery-generated\/[a-z0-9-]+\.(?:jpg|avif)$/);
      }
    }
  });

  it("uses the requested images and name for the stillness gallery entry", () => {
    const item = galleryItems.find((galleryItem) => galleryItem.slug === "a-moment-of-stillness");

    expect(item).toBeDefined();
    expect(item?.title.te).toBe("కటిన చివర దాన");
    expect(item?.image).toBe("/gallery-generated/a-moment-of-stillness.jpg");
    expect(item?.images.map((image) => image.src)).toEqual([
      "/gallery-generated/a-moment-of-stillness-1.jpg",
      "/gallery-generated/a-moment-of-stillness-2.jpg",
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
