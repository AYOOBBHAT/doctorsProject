import { createHash } from "node:crypto";

/**
 * Cloudinary signed-upload signature.
 * @see https://cloudinary.com/documentation/upload_images#generating_authentication_signatures
 *
 * Sign all upload parameters except: file, cloud_name, resource_type, api_key.
 * Sort keys alphabetically, join as key=value pairs with &, append API secret, SHA-1.
 */
export function createCloudinaryUploadSignature(
  params: Record<string, string | number | boolean>,
  apiSecret: string,
): string {
  const toSign = Object.keys(params)
    .filter((key) => {
      const value = params[key];
      return value !== undefined && value !== null && value !== "";
    })
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");

  return createHash("sha1")
    .update(toSign + apiSecret)
    .digest("hex");
}
