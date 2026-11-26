import { defineField, defineType } from "sanity";

export const video = defineType({
  name: "video",
  title: "Video",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "media",
      title: "Cloudinary video",
      type: "cloudinaryVideo",
      options: {
        folder: "the-surgeon-house/videos/educational",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "speciality",
      title: "Related speciality",
      type: "reference",
      to: [{ type: "speciality" }],
    }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      initialValue: false,
      description:
        "When published, featured videos can appear at the top of the video library.",
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "media.publicId",
      mediaUrl: "media.thumbnailUrl",
    },
    prepare({ title, subtitle, mediaUrl }) {
      return {
        title,
        subtitle,
        media: mediaUrl,
      };
    },
  },
});
