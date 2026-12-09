import { defineField, defineType } from "sanity";

export const doctor = defineType({
  name: "doctor",
  title: "Doctor",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Full name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "professionalTitle",
      title: "Professional title",
      type: "string",
      description:
        "Public title under the doctor name on About (and related profile surfaces). Leave empty to use the site-approved About fallback title. Keep aligned with the approved wording — do not invent specialities.",
    }),
    defineField({
      name: "shortBio",
      title: "Short biography",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "bio",
      title: "Biography",
      type: "blockContent",
    }),
    defineField({
      name: "portrait",
      title: "Portrait",
      type: "cloudinaryImage",
      options: {
        folder: "the-surgeon-house/doctor",
      },
    }),
    defineField({
      name: "qualifications",
      title: "Qualifications",
      type: "array",
      of: [{ type: "string" }],
      description: "Verified qualifications only. Leave empty until approved.",
    }),
    defineField({
      name: "experience",
      title: "Professional experience",
      type: "array",
      of: [{ type: "string" }],
      description:
        "Verified entries only. Put a tenure summary first when used (e.g. years of experience). Prefix former roles with “Ex” so the About page can separate current vs previous positions. Leave empty until approved.",
    }),
    defineField({
      name: "training",
      title: "Training",
      type: "array",
      of: [{ type: "string" }],
      description: "Verified training entries only. Leave empty until approved.",
    }),
    defineField({
      name: "memberships",
      title: "Professional memberships",
      type: "array",
      of: [{ type: "string" }],
      description:
        "Verified professional memberships only. Leave empty until approved.",
    }),
    defineField({
      name: "affiliations",
      title: "Hospital affiliations",
      type: "array",
      of: [{ type: "string" }],
      description:
        "Verified hospital affiliations only. Currency (current vs previous) is inferred on the About page from matching “Ex …” experience roles — keep institution names consistent with experience entries. Leave empty until approved.",
    }),
    defineField({
      name: "specialities",
      title: "Specialities",
      type: "array",
      of: [{ type: "reference", to: [{ type: "speciality" }] }],
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "professionalTitle",
      mediaUrl: "portrait.secureUrl",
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
