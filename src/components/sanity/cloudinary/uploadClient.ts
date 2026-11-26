import { isAllowedMimeType } from "@/lib/cloudinary/constants";
import {
  CloudinaryUploadError,
  mapCloudinaryUploadError,
} from "@/lib/cloudinary/errors";
import type { CloudinaryResourceType } from "@/lib/cloudinary/folders";
import type {
  CloudinaryUploadResult,
  CloudinaryUploadSignResponse,
} from "@/lib/cloudinary/types";

export type UploadProgressHandler = (percent: number) => void;

/**
 * Public website/API origin that serves POST /api/cloudinary/sign.
 * No trailing slash. Required for Sanity-hosted Studio (cross-origin).
 */
function getSignEndpoint(): string {
  const raw = process.env.NEXT_PUBLIC_CLOUDINARY_API_BASE_URL?.trim();

  if (!raw) {
    throw new CloudinaryUploadError(
      "signature",
      "Missing NEXT_PUBLIC_CLOUDINARY_API_BASE_URL. Set it to your public website/API origin (no trailing slash), then rebuild the Studio.",
    );
  }

  let base: string;
  try {
    base = new URL(raw).origin;
  } catch {
    throw new CloudinaryUploadError(
      "signature",
      "NEXT_PUBLIC_CLOUDINARY_API_BASE_URL is not a valid absolute URL.",
    );
  }

  return `${base}/api/cloudinary/sign`;
}

function isJsonContentType(response: Response): boolean {
  const value = response.headers.get("content-type") ?? "";
  return value.toLowerCase().includes("application/json");
}

async function requestSignature(options: {
  resourceType: CloudinaryResourceType;
  folder: string;
}): Promise<CloudinaryUploadSignResponse> {
  const endpoint = getSignEndpoint();
  let response: Response;

  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        resourceType: options.resourceType,
        folder: options.folder,
      }),
    });
  } catch {
    throw new CloudinaryUploadError(
      "signature",
      "Could not reach the signature endpoint. Check NEXT_PUBLIC_CLOUDINARY_API_BASE_URL and that the website/API is reachable.",
    );
  }

  // Cloudflare Access often returns HTML login / challenge pages instead of JSON.
  if (response.status === 401 || response.status === 403) {
    throw new CloudinaryUploadError(
      "signature",
      "Authentication required for uploads. Sign in with Cloudflare Access for this API origin in this browser, then retry.",
      response.status,
    );
  }

  if (response.redirected || !isJsonContentType(response)) {
    throw new CloudinaryUploadError(
      "signature",
      "The signature endpoint did not return JSON. If Cloudflare Access is enabled, complete Access login for the API origin, then retry.",
      response.status,
    );
  }

  let payload: CloudinaryUploadSignResponse | { error?: string };

  try {
    payload = (await response.json()) as
      | CloudinaryUploadSignResponse
      | { error?: string };
  } catch {
    throw new CloudinaryUploadError(
      "signature",
      `Signature endpoint returned a non-JSON response (HTTP ${response.status}).`,
      response.status,
    );
  }

  if (!response.ok) {
    throw new CloudinaryUploadError(
      "signature",
      "error" in payload && payload.error
        ? payload.error
        : `Failed to create upload signature (HTTP ${response.status}).`,
      response.status,
    );
  }

  const signed = payload as CloudinaryUploadSignResponse;

  if (!signed.signature || !signed.apiKey || !signed.cloudName) {
    throw new CloudinaryUploadError(
      "signature",
      "Signature response was incomplete. Check server Cloudinary configuration.",
      response.status,
    );
  }

  return signed;
}

function uploadWithProgress(
  file: File,
  signature: CloudinaryUploadSignResponse,
  onProgress?: UploadProgressHandler,
): Promise<CloudinaryUploadResult> {
  return new Promise((resolve, reject) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("api_key", signature.apiKey);
    formData.append("timestamp", String(signature.timestamp));
    formData.append("signature", signature.signature);
    formData.append("folder", signature.folder);
    formData.append("allowed_formats", signature.allowedFormats.join(","));

    const xhr = new XMLHttpRequest();
    const endpoint = `https://api.cloudinary.com/v1_1/${signature.cloudName}/${signature.resourceType}/upload`;

    xhr.open("POST", endpoint);
    xhr.upload.onprogress = (event) => {
      if (!event.lengthComputable || !onProgress) return;
      onProgress(Math.round((event.loaded / event.total) * 100));
    };

    xhr.onload = () => {
      try {
        const result = JSON.parse(xhr.responseText) as CloudinaryUploadResult & {
          error?: { message?: string };
        };

        if (xhr.status >= 200 && xhr.status < 300 && result.public_id) {
          resolve(result);
          return;
        }

        reject(
          new CloudinaryUploadError(
            "cloudinary-upload",
            mapCloudinaryUploadError(xhr.status, result.error?.message),
            xhr.status,
          ),
        );
      } catch {
        reject(
          new CloudinaryUploadError(
            "cloudinary-upload",
            "Cloudinary returned an invalid upload response.",
            xhr.status,
          ),
        );
      }
    };

    xhr.onerror = () =>
      reject(
        new CloudinaryUploadError(
          "cloudinary-upload",
          "Network error while uploading directly to Cloudinary. Check browser connectivity and Cloudinary CORS settings.",
        ),
      );

    xhr.onabort = () =>
      reject(
        new CloudinaryUploadError("cloudinary-upload", "Upload was aborted."),
      );

    xhr.send(formData);
  });
}

/**
 * Signed direct-to-Cloudinary upload.
 * Large files never pass through the Next.js server.
 */
export async function uploadToCloudinary(options: {
  file: File;
  resourceType: CloudinaryResourceType;
  folder: string;
  onProgress?: UploadProgressHandler;
}): Promise<CloudinaryUploadResult> {
  if (!options.file) {
    throw new CloudinaryUploadError(
      "file-selection",
      "No file was selected.",
    );
  }

  if (!isAllowedMimeType(options.resourceType, options.file.type)) {
    throw new CloudinaryUploadError(
      "validation",
      `Unsupported file type "${options.file.type || "unknown"}". Allowed: ${
        options.resourceType === "image"
          ? "JPEG, PNG, WebP, AVIF, GIF"
          : "MP4, WebM, MOV"
      }.`,
    );
  }

  const signature = await requestSignature({
    resourceType: options.resourceType,
    folder: options.folder,
  });

  if (options.file.size > signature.maxFileBytes) {
    const maxMb = Math.round(signature.maxFileBytes / (1024 * 1024));
    throw new CloudinaryUploadError(
      "validation",
      `File is ${(options.file.size / (1024 * 1024)).toFixed(1)}MB; maximum allowed is ${maxMb}MB.`,
    );
  }

  return uploadWithProgress(options.file, signature, options.onProgress);
}
