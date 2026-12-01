import nextEnv from "@next/env";
import { mkdtemp, rename, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const { loadEnvConfig } = nextEnv;
const projectDirectory = process.cwd();
const publicDirectory = join(projectDirectory, "public");
const outputDirectory = join(publicDirectory, "gallery-generated");
const assets = [
  { file: "home-hero.jpg", url: "https://images.unsplash.com/photo-1600618528240-fb9fc964b853?auto=format&fit=crop&w=2200&q=90" },
  { file: "membership-hero.jpg", url: "https://images.unsplash.com/photo-1520857014576-2c4f4c972b57?auto=format&fit=crop&w=2000&q=85" },
  { file: "a-moment-of-stillness.jpg", publicId: "images" },
  { file: "a-moment-of-stillness-1.avif", publicId: "pastel-coloured-sunset-landscape-with-female-yoga-pose_1048-21380" },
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

  if (url.protocol !== "cloudinary:" || !url.hostname || !url.username || !url.password) {
    throw new Error("CLOUDINARY_URL is invalid. Expected cloudinary://<api_key>:<api_secret>@<cloud_name>.");
  }

  let apiKey;
  let apiSecret;
  try {
    apiKey = decodeURIComponent(url.username);
    apiSecret = decodeURIComponent(url.password);
  } catch {
    throw new Error("CLOUDINARY_URL contains invalid encoded credentials.");
  }

  return { cloudName: url.hostname, apiKey, apiSecret };
}

async function getCloudinaryImageUrl(config, publicId) {
  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(config.cloudName)}/resources/image/upload/${encodeURIComponent(publicId)}`;
  let response;
  try {
    response = await fetch(endpoint, {
      redirect: "error",
      headers: {
        Authorization: `Basic ${Buffer.from(`${config.apiKey}:${config.apiSecret}`).toString("base64")}`,
      },
      signal: AbortSignal.timeout(30_000),
    });
  } catch {
    throw new Error(`Could not reach Cloudinary while looking up gallery image "${publicId}".`);
  }

  if (!response.ok) {
    throw new Error(`Cloudinary image lookup failed with HTTP ${response.status} for "${publicId}". Check the credentials and asset ID.`);
  }

  let resource;
  try {
    resource = await response.json();
  } catch {
    throw new Error(`Cloudinary returned an invalid response for gallery image "${publicId}".`);
  }

  if (!resource || typeof resource !== "object" ||
      resource.public_id !== publicId || typeof resource.secure_url !== "string") {
    throw new Error(`Cloudinary did not return the expected image "${publicId}".`);
  }

  const imageUrl = new URL(resource.secure_url);
  if (imageUrl.protocol !== "https:" || imageUrl.hostname !== "res.cloudinary.com" ||
      !imageUrl.pathname.startsWith(`/${config.cloudName}/image/upload/`)) {
    throw new Error(`Cloudinary returned an unexpected URL for gallery image "${publicId}".`);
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
  const temporaryDirectory = await mkdtemp(join(publicDirectory, ".gallery-generated-"));

  try {
    for (const asset of assets) {
      let imageUrl;
      if (asset.publicId) {
        imageUrl = await getCloudinaryImageUrl(config, asset.publicId);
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
