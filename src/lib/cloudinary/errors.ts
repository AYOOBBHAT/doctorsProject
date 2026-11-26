/**
 * Staged upload errors — shown in Studio without leaking credentials.
 */
export type UploadStage =
  | "file-selection"
  | "validation"
  | "signature"
  | "cloudinary-upload"
  | "sanity-save";

export class CloudinaryUploadError extends Error {
  readonly stage: UploadStage;
  readonly statusCode?: number;

  constructor(stage: UploadStage, message: string, statusCode?: number) {
    super(message);
    this.name = "CloudinaryUploadError";
    this.stage = stage;
    this.statusCode = statusCode;
  }
}

export function formatUploadError(error: unknown): string {
  if (error instanceof CloudinaryUploadError) {
    return `${stageLabel(error.stage)}: ${error.message}`;
  }

  if (error instanceof Error && error.message.trim()) {
    return error.message;
  }

  return "Upload failed for an unknown reason.";
}

export function stageLabel(stage: UploadStage): string {
  switch (stage) {
    case "file-selection":
      return "File selection";
    case "validation":
      return "Validation";
    case "signature":
      return "Signature";
    case "cloudinary-upload":
      return "Cloudinary upload";
    case "sanity-save":
      return "Saving to Sanity";
    default:
      return "Upload";
  }
}

/**
 * Map Cloudinary API errors to actionable, non-sensitive Studio messages.
 */
export function mapCloudinaryUploadError(
  statusCode: number,
  rawMessage?: string,
): string {
  const message = rawMessage?.trim() ?? "";

  if (
    statusCode === 401 ||
    /invalid\s+signature/i.test(message) ||
    /unauthorized/i.test(message)
  ) {
    return "Cloudinary rejected the upload signature. Check server credentials and try again.";
  }

  if (
    statusCode === 403 ||
    /missing permissions/i.test(message) ||
    /actions=\["create"\]/i.test(message)
  ) {
    return "Cloudinary denied upload permission (missing \"create\" on this API key). Enable upload/create for the key in the Cloudinary console, then retry.";
  }

  if (statusCode === 400 && /format/i.test(message)) {
    return "Cloudinary rejected the file format. Use an approved image or video type.";
  }

  if (statusCode === 413 || /too large|file size/i.test(message)) {
    return "The file is too large for Cloudinary to accept.";
  }

  if (message) {
    // Strip environment IDs / internal codes while keeping the useful text.
    return message.replace(/\[[^\]]+\]\s*/g, "").trim() || message;
  }

  return `Cloudinary upload failed (HTTP ${statusCode}).`;
}
