import nextEnv from "@next/env";
import cloudinaryPackage from "cloudinary";
import { mkdtemp, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const { loadEnvConfig } = nextEnv;
const { v2: cloudinary } = cloudinaryPackage;
const projectDirectory = process.cwd();
const publicDirectory = join(projectDirectory, "public");
const outputDirectory = join(publicDirectory, "gallery-generated");
const assets = [
  { file: "home-hero.jpg", url: "https://images.unsplash.com/photo-1600618528240-fb9fc964b853?auto=format&fit=crop&w=2200&q=90" },
  { file: "membership-hero.jpg", url: "https://images.unsplash.com/photo-1520857014576-2c4f4c972b57?auto=format&fit=crop&w=2000&q=85" },
  { file: "a-moment-of-stillness.jpg", publicId: "WhatsApp_Image_2026-12-01_at_10.45.29", version: 1796138796 },
  { file: "a-moment-of-stillness-1.jpg", publicId: "WhatsApp_Image_2026-12-01_at_10.45.48", version: 1796138795 },
  { file: "a-moment-of-stillness-2.jpg", publicId: "WhatsApp_Image_2026-12-01_at_10.45.48_1", version: 1796138795 },
  { file: "making-space-to-reflect.jpg", url: "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=1400&q=85" },
  { file: "growing-together.jpg", url: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1400&q=85" },
  { file: "shared-moments.jpg", url: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=85" },
  { file: "finding-calm-in-practice.jpg", url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1400&q=85" },
  { file: "learning-from-one-another.jpg", url: "https://images.unsplash.com/photo-1531988042231-d39a9cc12a9a?auto=format&fit=crop&w=1400&q=85" },
];
const maximumImageSize = 25 * 1024 * 1024;

function readCloudinaryConfig(value) {
  if (!value) {
    throw new Error("CLOUDINARY_URL is required. Set it in .env.local or your build environment.");
  }

  let url;
  try {
    url = new URL(value);
  } catch {
    throw new Error("CLOUDINARY_URL is invalid. Expected cloudinary://<api_key>:<api_secret>@<cloud_name>.");
  }

  if (url.protocol !== "cloudinary:" || !url.hostname) {
    throw new Error("CLOUDINARY_URL is invalid. Expected cloudinary://<api_key>:<api_secret>@<cloud_name>.");
  }

  return { cloudName: url.hostname };
}

function getCloudinaryImageUrl(config, asset) {
  const imageUrl = new URL(cloudinary.url(asset.publicId, {
    resource_type: "image",
    type: "upload",
    format: asset.file.split(".").pop(),
    version: String(asset.version),
    secure: true,
    urlAnalytics: false,
  }));
  if (imageUrl.protocol !== "https:" || imageUrl.hostname !== "res.cloudinary.com" ||
      !imageUrl.pathname.startsWith(`/${config.cloudName}/image/upload/`)) {
    throw new Error(`Cloudinary generated an unexpected URL for gallery image "${asset.publicId}".`);
  }

  return imageUrl;
}

async function downloadImage(url, file) {
  let response;
  try {
    response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(30_000) });
  } catch {
    throw new Error(`Could not download gallery image "${file}".`);
  }

  if (!response.ok) {
    throw new Error(`Downloading gallery image "${file}" failed with HTTP ${response.status}.`);
  }

  const contentType = response.headers.get("content-type");
  if (!contentType?.toLowerCase().startsWith("image/")) {
    throw new Error(`Gallery asset "${file}" did not return an image.`);
  }

  const image = Buffer.from(await response.arrayBuffer());
  if (image.length === 0 || image.length > maximumImageSize) {
    throw new Error(`Gallery image "${file}" is empty or exceeds the 25 MB size limit.`);
  }

  return image;
}

async function syncGalleryAssets() {
  loadEnvConfig(projectDirectory);
  const config = readCloudinaryConfig(process.env.CLOUDINARY_URL);
  cloudinary.config({
    cloud_name: config.cloudName,
    secure: true,
  });
  const temporaryDirectory = await mkdtemp(join(publicDirectory, ".gallery-generated-"));

  try {
    for (const asset of assets) {
      let imageUrl;
      if (asset.publicId) {
        imageUrl = getCloudinaryImageUrl(config, asset);
      } else {
        imageUrl = new URL(asset.url);
        if (imageUrl.protocol !== "https:" || imageUrl.hostname !== "images.unsplash.com") {
          throw new Error(`Gallery asset "${asset.file}" has an unsupported source.`);
        }
      }

      const image = await downloadImage(imageUrl, asset.file);
      await writeFile(join(temporaryDirectory, asset.file), image);
      console.log(`Downloaded gallery image: ${asset.file}`);
    }

    await rm(outputDirectory, { recursive: true, force: true });
    await rename(temporaryDirectory, outputDirectory);
  } catch (error) {
    await rm(temporaryDirectory, { recursive: true, force: true });
    throw error;
  }
}

syncGalleryAssets().catch((error) => {
  console.error(error instanceof Error ? error.message : "Gallery asset synchronization failed.");
  process.exitCode = 1;
});
