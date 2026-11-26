import type { CloudinaryResourceType } from "./folders";

export type CloudinaryTransformOptions = {
  width?: number;
  height?: number;
  crop?: "fill" | "fit" | "limit" | "scale" | "thumb";
  quality?: "auto" | number;
  format?: "auto" | string;
  gravity?: "auto" | "face" | "center";
};

function buildTransformSegment(options: CloudinaryTransformOptions): string {
  const parts: string[] = [];

  if (options.width) parts.push(`w_${options.width}`);
  if (options.height) parts.push(`h_${options.height}`);
  if (options.crop) parts.push(`c_${options.crop}`);
  if (options.gravity) parts.push(`g_${options.gravity}`);
  if (options.quality !== undefined) parts.push(`q_${options.quality}`);
  if (options.format) parts.push(`f_${options.format}`);

  return parts.join(",");
}

/**
 * Build a Cloudinary delivery URL with optional transformations.
 * Media files are always served from Cloudinary — never from Sanity.
 */
export function buildCloudinaryUrl(options: {
  cloudName: string;
  publicId: string;
  resourceType?: CloudinaryResourceType;
  version?: number | string;
  transforms?: CloudinaryTransformOptions;
}): string {
  const resourceType = options.resourceType ?? "image";
  const transform = options.transforms
    ? buildTransformSegment(options.transforms)
    : "";
  const version = options.version ? `v${options.version}/` : "";
  const transformPath = transform ? `${transform}/` : "";

  return `https://res.cloudinary.com/${options.cloudName}/${resourceType}/upload/${transformPath}${version}${options.publicId}`;
}

/** Optimised image URL defaults for website delivery. */
export function buildOptimisedImageUrl(options: {
  cloudName: string;
  publicId: string;
  version?: number | string;
  width?: number;
  height?: number;
}): string {
  return buildCloudinaryUrl({
    cloudName: options.cloudName,
    publicId: options.publicId,
    resourceType: "image",
    version: options.version,
    transforms: {
      width: options.width,
      height: options.height,
      crop: options.width || options.height ? "fill" : undefined,
      gravity: "auto",
      quality: "auto",
      format: "auto",
    },
  });
}

/** Video delivery URL (original or transformed). */
export function buildVideoDeliveryUrl(options: {
  cloudName: string;
  publicId: string;
  version?: number | string;
  format?: string;
}): string {
  const base = buildCloudinaryUrl({
    cloudName: options.cloudName,
    publicId: options.publicId,
    resourceType: "video",
    version: options.version,
    transforms: {
      quality: "auto",
      format: options.format ?? "auto",
    },
  });

  return base;
}

/** Video thumbnail (frame) URL. */
export function buildVideoThumbnailUrl(options: {
  cloudName: string;
  publicId: string;
  version?: number | string;
  width?: number;
}): string {
  return buildCloudinaryUrl({
    cloudName: options.cloudName,
    publicId: options.publicId,
    resourceType: "video",
    version: options.version,
    transforms: {
      width: options.width ?? 640,
      crop: "fill",
      quality: "auto",
      format: "auto",
    },
  });
}
