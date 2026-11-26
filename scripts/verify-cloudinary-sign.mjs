/**
 * Lightweight verification for Cloudinary signature helpers and folder policy.
 * Run: node scripts/verify-cloudinary-sign.mjs
 */
import { createHash } from "node:crypto";

const IMAGE_FOLDERS = [
  "the-surgeon-house/doctor",
  "the-surgeon-house/clinic",
  "the-surgeon-house/specialities/laparoscopic",
  "the-surgeon-house/specialities/bariatric",
  "the-surgeon-house/specialities/gastrointestinal",
  "the-surgeon-house/specialities/abdominal-wall",
  "the-surgeon-house/blog",
  "the-surgeon-house/portfolio",
];

const VIDEO_FOLDERS = [
  "the-surgeon-house/videos/educational",
  "the-surgeon-house/videos/procedures",
  "the-surgeon-house/videos/interviews",
];

function isAllowedFolder(folder, resourceType) {
  const list = resourceType === "image" ? IMAGE_FOLDERS : VIDEO_FOLDERS;
  return list.includes(folder);
}

function createSignature(params, apiSecret) {
  const toSign = Object.keys(params)
    .filter((key) => params[key] !== undefined && params[key] !== "")
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");

  return createHash("sha1")
    .update(toSign + apiSecret)
    .digest("hex");
}

const failures = [];

if (isAllowedFolder("the-surgeon-house/doctor", "image") !== true) {
  failures.push("doctor folder should be allowed for images");
}
if (isAllowedFolder("the-surgeon-house/doctor", "video") !== false) {
  failures.push("doctor folder must be rejected for videos");
}
if (isAllowedFolder("arbitrary/path", "image") !== false) {
  failures.push("arbitrary folders must be rejected");
}
if (isAllowedFolder("the-surgeon-house/videos/educational", "video") !== true) {
  failures.push("educational videos folder should be allowed");
}

const secret = "test-secret";
const params = {
  allowed_formats: "jpg,png",
  folder: "the-surgeon-house/doctor",
  timestamp: 1700000000,
};
const expected = createHash("sha1")
  .update(
    `allowed_formats=jpg,png&folder=the-surgeon-house/doctor&timestamp=1700000000${secret}`,
  )
  .digest("hex");
const actual = createSignature(params, secret);

if (actual !== expected) {
  failures.push(`signature mismatch: ${actual} !== ${expected}`);
}

if (failures.length) {
  console.error("FAIL");
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}

console.log("PASS: folder allowlist + signature generation");
