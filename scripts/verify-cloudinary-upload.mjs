import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const env = Object.fromEntries(
  readFileSync(".env.local", "utf8")
    .split(/\r?\n/)
    .filter(Boolean)
    .filter((line) => !line.startsWith("#"))
    .map((line) => {
      const index = line.indexOf("=");
      return [line.slice(0, index), line.slice(index + 1)];
    }),
);

const cloudName = env.CLOUDINARY_CLOUD_NAME;
const apiKey = env.CLOUDINARY_API_KEY;
const apiSecret = env.CLOUDINARY_API_SECRET;

if (!cloudName || !apiKey || !apiSecret) {
  console.error("Missing Cloudinary credentials in .env.local");
  process.exit(1);
}

const pngBase64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";
const tmpPath = join(tmpdir(), "tsh-cloudinary-test.png");
writeFileSync(tmpPath, Buffer.from(pngBase64, "base64"));

const folder = "the-surgeon-house/doctor";
const timestamp = Math.round(Date.now() / 1000);
const allowedFormats = "jpg,jpeg,png,webp,avif,gif";
const toSign = `allowed_formats=${allowedFormats}&folder=${folder}&timestamp=${timestamp}${apiSecret}`;
const signature = createHash("sha1").update(toSign).digest("hex");

const form = new FormData();
form.append(
  "file",
  new Blob([readFileSync(tmpPath)], { type: "image/png" }),
  "tsh-cloudinary-test.png",
);
form.append("api_key", apiKey);
form.append("timestamp", String(timestamp));
form.append("signature", signature);
form.append("folder", folder);
form.append("allowed_formats", allowedFormats);

const response = await fetch(
  `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
  { method: "POST", body: form },
);
const payload = await response.json();

try {
  unlinkSync(tmpPath);
} catch {
  // ignore cleanup errors
}

if (!response.ok) {
  console.error("UPLOAD_FAIL", response.status, payload);
  process.exit(1);
}

console.log(
  "UPLOAD_OK",
  payload.public_id,
  payload.resource_type,
  payload.format,
  Boolean(payload.secure_url),
);
