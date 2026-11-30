import { defineField, defineType } from "sanity";

export const speciality = defineType({
  name: "speciality",
  title: "Speciality",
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
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "blockContent",
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "cloudinaryImage",
      options: {
        folder: "the-surgeon-house/specialities/laparoscopic",
      },
      description:
        "Upload into the matching speciality subfolder via the media picker.",
    }),
    defineField({
      name: "procedures",
      title: "Relevant procedures or treatment areas",
      type: "array",
      of: [{ type: "specialityProcedure" }],
      description:
        "Verified procedure names only, with optional nested procedures. Do not invent clinical claims or technique descriptions.",
      options: {
        sortable: true,
      },
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      initialValue: 0,
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  orderings: [
    {
      title: "Display order",
      name: "orderAsc",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "summary",
      mediaUrl: "image.secureUrl",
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
