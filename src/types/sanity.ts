/**
 * Hand-maintained Sanity document types for application use.
 * Align these with schemas under `src/sanity/schemaTypes`.
 */

export type SanitySlug = {
  current?: string;
};

export type SanitySeo = {
  metaTitle?: string;
  metaDescription?: string;
};

export type SanitySocialLink = {
  platform?:
    | "website"
    | "linkedin"
    | "youtube"
    | "instagram"
    | "facebook"
    | "x";
  url?: string;
};

export type SanityBlockContent = unknown[];

/** Cloudinary image reference stored in Sanity (file lives in Cloudinary). */
export type CloudinaryImageAsset = {
  _type?: "cloudinaryImage";
  publicId?: string;
  secureUrl?: string;
  resourceType?: "image";
  format?: string;
  width?: number;
  height?: number;
  bytes?: number;
  version?: number;
  folder?: string;
  alt?: string;
  caption?: string;
};

/** Cloudinary video reference stored in Sanity (file lives in Cloudinary). */
export type CloudinaryVideoAsset = {
  _type?: "cloudinaryVideo";
  publicId?: string;
  secureUrl?: string;
  resourceType?: "video";
  format?: string;
  width?: number;
  height?: number;
  bytes?: number;
  duration?: number;
  version?: number;
  folder?: string;
  thumbnailUrl?: string;
  title?: string;
  description?: string;
};

/** @deprecated Prefer CloudinaryImageAsset — kept for transitional typing. */
export type SanityImage = CloudinaryImageAsset;

export type Doctor = {
  _id: string;
  name?: string;
  slug?: SanitySlug;
  professionalTitle?: string;
  shortBio?: string;
  bio?: SanityBlockContent;
  portrait?: CloudinaryImageAsset;
  qualifications?: string[];
  experience?: string[];
  training?: string[];
  memberships?: string[];
  affiliations?: string[];
  specialities?: Array<Pick<Speciality, "_id" | "title" | "slug">>;
  seo?: SanitySeo;
};

export type SanitySpecialityProcedureChild = {
  _key?: string;
  _type?: "specialityProcedureChild";
  title?: string;
};

export type SanitySpecialityProcedure = {
  _key?: string;
  _type?: "specialityProcedure";
  title?: string;
  subprocedures?: SanitySpecialityProcedureChild[];
};

export type Speciality = {
  _id: string;
  title?: string;
  slug?: SanitySlug;
  summary?: string;
  description?: SanityBlockContent;
  image?: CloudinaryImageAsset;
  /** Structured procedures, or legacy string values during migration. */
  procedures?: Array<string | SanitySpecialityProcedure>;
  order?: number;
  seo?: SanitySeo;
};

export type Category = {
  _id: string;
  title?: string;
  slug?: SanitySlug;
  description?: string;
};

export type Post = {
  _id: string;
  title?: string;
  slug?: SanitySlug;
  excerpt?: string;
  mainImage?: CloudinaryImageAsset;
  body?: SanityBlockContent;
  categories?: Array<Pick<Category, "_id" | "title" | "slug">>;
  author?: Pick<
    Doctor,
    "_id" | "name" | "slug" | "professionalTitle" | "portrait"
  >;
  publishedAt?: string;
  featured?: boolean;
  seo?: SanitySeo;
};

export type Video = {
  _id: string;
  title?: string;
  slug?: SanitySlug;
  description?: string;
  media?: CloudinaryVideoAsset;
  publishedAt?: string;
  featured?: boolean;
  speciality?: Pick<Speciality, "_id" | "title" | "slug">;
  seo?: SanitySeo;
};

export type Portfolio = {
  _id: string;
  title?: string;
  slug?: SanitySlug;
  summary?: string;
  description?: SanityBlockContent;
  images?: CloudinaryImageAsset[];
  speciality?: Pick<Speciality, "_id" | "title" | "slug">;
  completedAt?: string;
  featured?: boolean;
  seo?: SanitySeo;
};

export type Faq = {
  _id: string;
  question?: string;
  answer?: SanityBlockContent;
  category?: string;
  speciality?: Pick<Speciality, "_id" | "title" | "slug">;
  order?: number;
  published?: boolean;
};

export type SiteSettings = {
  _id: string;
  siteName?: string;
  tagline?: string;
  logo?: CloudinaryImageAsset;
  contactEmail?: string;
  contactPhone?: string;
  address?: string;
  /** Optional override for the verified Google Maps place URL. */
  mapsUrl?: string;
  socialLinks?: SanitySocialLink[];
  seo?: SanitySeo;
};
