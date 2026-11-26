import { defineArrayMember, defineField, defineType } from "sanity";

export const portfolio = defineType({
  name: "portfolio",
  title: "Portfolio",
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
      name: "images",
      title: "Images",
      type: "array",
      of: [
        defineArrayMember({
          type: "cloudinaryImage",
          options: {
            folder: "the-surgeon-house/portfolio",
          },
        }),
      ],
    }),
    defineField({
      name: "speciality",
      title: "Related speciality",
      type: "reference",
      to: [{ type: "speciality" }],
    }),
    defineField({
      name: "completedAt",
      title: "Completed at",
      type: "date",
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      initialValue: false,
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
      subtitle: "summary",
      mediaUrl: "images.0.secureUrl",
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
