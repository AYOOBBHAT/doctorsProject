import { defineField, defineType } from "sanity";

import { CloudinaryMediaInput } from "@/components/sanity/cloudinary/CloudinaryMediaInput";
import { CloudinaryPreview } from "@/components/sanity/cloudinary/CloudinaryPreview";
import type { CloudinaryVideoFolder } from "@/lib/cloudinary";

export type CloudinaryVideoOptions = {
  folder?: CloudinaryVideoFolder;
};

export const cloudinaryVideo = defineType({
  name: "cloudinaryVideo",
  title: "Cloudinary Video",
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
      initialValue: "video",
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
      name: "duration",
      title: "Duration (seconds)",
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
      name: "thumbnailUrl",
      title: "Thumbnail URL",
      type: "url",
      readOnly: true,
    }),
    defineField({
      name: "title",
      title: "Title",
      type: "string",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "publicId",
      mediaUrl: "thumbnailUrl",
      resourceType: "resourceType",
    },
    prepare({ title, subtitle, mediaUrl, resourceType }) {
      return {
        title: title || "Cloudinary video",
        subtitle,
        mediaUrl,
        resourceType: resourceType || "video",
      };
    },
  },
});
