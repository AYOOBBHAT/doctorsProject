import type { SchemaTypeDefinition } from "sanity";

import { category } from "./documents/category";
import { doctor } from "./documents/doctor";
import { faq } from "./documents/faq";
import { portfolio } from "./documents/portfolio";
import { post } from "./documents/post";
import { service } from "./documents/service";
import { siteSettings } from "./documents/siteSettings";
import { speciality } from "./documents/speciality";
import { video } from "./documents/video";
import { blockContent } from "./objects/blockContent";
import { cloudinaryImage } from "./objects/cloudinaryImage";
import { cloudinaryVideo } from "./objects/cloudinaryVideo";
import { seo } from "./objects/seo";
import { socialLink } from "./objects/socialLink";
import {
  specialityProcedure,
  specialityProcedureChild,
} from "./objects/specialityProcedure";

export const schemaTypes: SchemaTypeDefinition[] = [
  // Documents
  doctor,
  speciality,
  service,
  post,
  category,
  video,
  portfolio,
  faq,
  siteSettings,
  // Objects
  blockContent,
  cloudinaryImage,
  cloudinaryVideo,
  seo,
  socialLink,
  specialityProcedure,
  specialityProcedureChild,
];
