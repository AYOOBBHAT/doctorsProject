import { defineField, defineType } from "sanity";

import { CloudinaryMediaInput } from "@/components/sanity/cloudinary/CloudinaryMediaInput";
import { CloudinaryPreview } from "@/components/sanity/cloudinary/CloudinaryPreview";
import type { CloudinaryImageFolder } from "@/lib/cloudinary";

export type CloudinaryImageOptions = {
  folder?: CloudinaryImageFolder;
};

export const cloudinaryImage = defineType({
  name: "cloudinaryImage",
  title: "Cloudinary Image",
  type: "object",
  components: {
    input: CloudinaryMediaInput,
    preview: CloudinaryPreview,
  },
  fields: [
    defineField({
      name: "publicId",
      title: "Public ID",
      type: "string",
      validation: (rule) => rule.required(),
      readOnly: true,
    }),
    defineField({
      name: "secureUrl",
      title: "Secure URL",
      type: "url",
      validation: (rule) => rule.required().uri({ scheme: ["https"] }),
      readOnly: true,
    }),
    defineField({
      name: "resourceType",
      title: "Resource type",
      type: "string",
      initialValue: "image",
      readOnly: true,
    }),
    defineField({
      name: "format",
      title: "Format",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "width",
      title: "Width",
      type: "number",
      readOnly: true,
    }),
    defineField({
      name: "height",
      title: "Height",
      type: "number",
      readOnly: true,
    }),
    defineField({
      name: "bytes",
      title: "Bytes",
      type: "number",
      readOnly: true,
    }),
    defineField({
      name: "version",
      title: "Version",
      type: "number",
      readOnly: true,
    }),
    defineField({
      name: "folder",
      title: "Folder",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
    }),
  ],
  preview: {
    select: {
      title: "alt",
      subtitle: "publicId",
      mediaUrl: "secureUrl",
      resourceType: "resourceType",
    },
    prepare({ title, subtitle, mediaUrl, resourceType }) {
      return {
        title: title || "Cloudinary image",
        subtitle,
        mediaUrl,
        resourceType: resourceType || "image",
      };
    },
  },
});
