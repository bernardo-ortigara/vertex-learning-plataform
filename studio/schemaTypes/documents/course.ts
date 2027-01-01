import { BookIcon } from "@sanity/icons/Book";
import { defineArrayMember, defineField, defineType } from "sanity";
import { altText } from "../objects/alt-text";

export const course = defineType({
  name: "course",
  type: "document",
  icon: BookIcon,
  groups: [
    { name: "details", default: true },
    { name: "marketing" },
    { name: "curriculum" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      group: "details",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      group: "details",
      options: { source: "title" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      type: "text",
      rows: 3,
      group: "details",
      validation: (rule) => [
        rule.required(),
        rule.max(200).warning("Course cards cut long summaries short"),
      ],
    }),
    defineField({
      name: "instructor",
      type: "reference",
      to: [{ type: "instructor" }],
      group: "details",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      type: "reference",
      to: [{ type: "category" }],
      group: "details",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "level",
      type: "string",
      group: "details",
      options: {
        list: [
          { title: "Beginner", value: "beginner" },
          { title: "Intermediate", value: "intermediate" },
          { title: "Advanced", value: "advanced" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "coverImage",
      type: "image",
      group: "marketing",
      options: { hotspot: true },
      fields: [altText],
    }),
    defineField({
      name: "price",
      title: "Price in US dollars",
      type: "number",
      group: "marketing",
      description: "Use 0 for a free course.",
      validation: (rule) => rule.required().min(0).precision(2),
    }),
    defineField({ name: "popular", type: "boolean", group: "marketing", initialValue: false }),
    defineField({
      name: "studentCount",
      type: "number",
      group: "marketing",
      description: "For display only.",
      validation: (rule) => rule.integer().min(0),
    }),
    defineField({
      name: "learningOutcomes",
      title: "What you'll learn",
      type: "array",
      group: "marketing",
      of: [defineArrayMember({ type: "learningOutcome" })],
    }),
    defineField({
      name: "modules",
      type: "array",
      group: "curriculum",
      description: "In teaching order.",
      of: [defineArrayMember({ type: "module" })],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: { select: { title: "title", subtitle: "instructor.name", media: "coverImage" } },
});
