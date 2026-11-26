/**
 * Approved Cloudinary folders for The Surgeon House.
 * Uploads outside this allowlist are rejected by the sign endpoint.
 */

export const CLOUDINARY_ROOT_FOLDER = "the-surgeon-house" as const;

export const CLOUDINARY_IMAGE_FOLDERS = [
  `${CLOUDINARY_ROOT_FOLDER}/doctor`,
  `${CLOUDINARY_ROOT_FOLDER}/clinic`,
  `${CLOUDINARY_ROOT_FOLDER}/specialities/laparoscopic`,
  `${CLOUDINARY_ROOT_FOLDER}/specialities/bariatric`,
  `${CLOUDINARY_ROOT_FOLDER}/specialities/gastrointestinal`,
  `${CLOUDINARY_ROOT_FOLDER}/specialities/abdominal-wall`,
  `${CLOUDINARY_ROOT_FOLDER}/blog`,
  `${CLOUDINARY_ROOT_FOLDER}/portfolio`,
] as const;

export const CLOUDINARY_VIDEO_FOLDERS = [
  `${CLOUDINARY_ROOT_FOLDER}/videos/educational`,
  `${CLOUDINARY_ROOT_FOLDER}/videos/procedures`,
  `${CLOUDINARY_ROOT_FOLDER}/videos/interviews`,
] as const;

export type CloudinaryImageFolder = (typeof CLOUDINARY_IMAGE_FOLDERS)[number];
export type CloudinaryVideoFolder = (typeof CLOUDINARY_VIDEO_FOLDERS)[number];
export type CloudinaryFolder = CloudinaryImageFolder | CloudinaryVideoFolder;
export type CloudinaryResourceType = "image" | "video";

export const CLOUDINARY_FOLDER_LABELS = {
  "the-surgeon-house/doctor": "Doctor",
  "the-surgeon-house/clinic": "Clinic",
  "the-surgeon-house/specialities/laparoscopic": "Speciality — Laparoscopic",
  "the-surgeon-house/specialities/bariatric": "Speciality — Bariatric",
  "the-surgeon-house/specialities/gastrointestinal":
    "Speciality — Gastrointestinal",
  "the-surgeon-house/specialities/abdominal-wall":
    "Speciality — Abdominal Wall",
  "the-surgeon-house/blog": "Blog",
  "the-surgeon-house/portfolio": "Portfolio",
  "the-surgeon-house/videos/educational": "Videos — Educational",
  "the-surgeon-house/videos/procedures": "Videos — Procedures",
  "the-surgeon-house/videos/interviews": "Videos — Interviews",
} as const satisfies Record<CloudinaryFolder, string>;

export function getFoldersForResourceType(
  resourceType: CloudinaryResourceType,
): readonly CloudinaryFolder[] {
  return resourceType === "image"
    ? CLOUDINARY_IMAGE_FOLDERS
    : CLOUDINARY_VIDEO_FOLDERS;
}

export function isAllowedFolder(
  folder: string,
  resourceType: CloudinaryResourceType,
): folder is CloudinaryFolder {
  return (getFoldersForResourceType(resourceType) as readonly string[]).includes(
    folder,
  );
}
