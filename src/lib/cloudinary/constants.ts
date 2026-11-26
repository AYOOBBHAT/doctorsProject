import type { CloudinaryResourceType } from "./folders";

export const IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
] as const;

export const VIDEO_MIME_TYPES = [
  "video/mp4",
  "video/webm",
  "video/quicktime",
] as const;

export const IMAGE_ALLOWED_FORMATS = [
  "jpg",
  "jpeg",
  "png",
  "webp",
  "avif",
  "gif",
] as const;

export const VIDEO_ALLOWED_FORMATS = ["mp4", "webm", "mov"] as const;

export function getAllowedFormats(
  resourceType: CloudinaryResourceType,
): readonly string[] {
  return resourceType === "image"
    ? IMAGE_ALLOWED_FORMATS
    : VIDEO_ALLOWED_FORMATS;
}

export function getAllowedMimeTypes(
  resourceType: CloudinaryResourceType,
): readonly string[] {
  return resourceType === "image" ? IMAGE_MIME_TYPES : VIDEO_MIME_TYPES;
}

export function isAllowedMimeType(
  resourceType: CloudinaryResourceType,
  mimeType: string,
): boolean {
  return (getAllowedMimeTypes(resourceType) as readonly string[]).includes(
    mimeType,
  );
}
