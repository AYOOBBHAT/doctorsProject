function assertValue(value: string | undefined, name: string): string {
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

function parsePositiveInt(value: string | undefined, fallback: number): number {
  if (!value) {
    return fallback;
  }

  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

/** Server-only Cloudinary credentials and limits. */
export function getCloudinaryServerEnv() {
  return {
    cloudName: assertValue(
      process.env.CLOUDINARY_CLOUD_NAME ??
        process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
      "CLOUDINARY_CLOUD_NAME",
    ),
    apiKey: assertValue(process.env.CLOUDINARY_API_KEY, "CLOUDINARY_API_KEY"),
    apiSecret: assertValue(
      process.env.CLOUDINARY_API_SECRET,
      "CLOUDINARY_API_SECRET",
    ),
    maxImageBytes: parsePositiveInt(
      process.env.CLOUDINARY_MAX_IMAGE_BYTES,
      10 * 1024 * 1024,
    ),
    maxVideoBytes: parsePositiveInt(
      process.env.CLOUDINARY_MAX_VIDEO_BYTES,
      100 * 1024 * 1024,
    ),
  };
}

/** Public cloud name for delivery URL helpers (safe in the browser). */
export function getCloudinaryCloudName(): string {
  return assertValue(
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ??
      process.env.CLOUDINARY_CLOUD_NAME,
    "NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME",
  );
}
