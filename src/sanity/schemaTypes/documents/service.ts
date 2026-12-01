import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * Long-form clinical service page (e.g. rectal prolapse treatment).
 * Approved routes are still gated in site config; Studio edits enrich published copy.
 */
export const service = defineType({
  name: "service",
  title: "Service page",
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
      description: "Short hero supporting text shown under the page title.",
    }),
    defineField({
      name: "image",
      title: "Hero image",
      type: "cloudinaryImage",
      options: {
        folder: "the-surgeon-house/speciality",
      },
    }),
    defineField({
      name: "overview",
      title: "What is this condition?",
      type: "array",
      of: [defineArrayMember({ type: "text" })],
      description: "Paragraphs explaining the condition in patient-friendly language.",
    }),
    defineField({
      name: "published",
      title: "Published",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "relatedSpeciality",
      title: "Related speciality",
      type: "reference",
      to: [{ type: "speciality" }],
    }),
    defineField({
      name: "faqs",
      title: "FAQs",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "serviceFaq",
          fields: [
            defineField({
              name: "question",
              title: "Question",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "answer",
              title: "Answer",
              type: "text",
              rows: 4,
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: { title: "question" },
          },
        }),
      ],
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
      subtitle: "slug.current",
    },
  },
});
