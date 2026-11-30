import { defineArrayMember, defineField, defineType } from "sanity";

/**
 * Nested procedure under a parent speciality procedure.
 * Stable object keys are assigned by Sanity for reorder/edit safety.
 */
export const specialityProcedureChild = defineType({
  name: "specialityProcedureChild",
  title: "Nested procedure",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Procedure name",
      type: "string",
      validation: (rule) => rule.required().min(2).max(160),
    }),
  ],
  preview: {
    select: { title: "title" },
    prepare({ title }) {
      return { title: title || "Nested procedure" };
    },
  },
});

/**
 * Top-level procedure for a speciality, optionally with nested procedures.
 */
export const specialityProcedure = defineType({
  name: "specialityProcedure",
  title: "Procedure",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Procedure name",
      type: "string",
      validation: (rule) => rule.required().min(2).max(160),
    }),
    defineField({
      name: "subprocedures",
      title: "Nested procedures",
      type: "array",
      of: [
        defineArrayMember({
          type: "specialityProcedureChild",
        }),
      ],
      description:
        "Optional nested procedures under this parent (for example hernia subtypes).",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subprocedures: "subprocedures",
    },
    prepare({ title, subprocedures }) {
      const count = Array.isArray(subprocedures) ? subprocedures.length : 0;
      return {
        title: title || "Procedure",
        subtitle: count
          ? `${count} nested procedure${count === 1 ? "" : "s"}`
          : "No nested procedures",
      };
    },
  },
});
