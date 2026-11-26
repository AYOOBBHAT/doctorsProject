/**
 * Safe server-side Cloudinary diagnostics.
 * Never log secrets, signatures, API keys, or raw credential material.
 */
type SafeCloudinaryLogFields = {
  route: "sign" | "assets";
  event: string;
  resourceType?: string;
  folder?: string;
  status?: number;
  assetCount?: number;
  reason?: string;
};

export function logCloudinaryDiagnostic(fields: SafeCloudinaryLogFields): void {
  const payload = {
    scope: "cloudinary",
    ...fields,
    at: new Date().toISOString(),
  };

  if (fields.status && fields.status >= 400) {
    console.warn("[cloudinary]", payload);
    return;
  }

  console.info("[cloudinary]", payload);
}
