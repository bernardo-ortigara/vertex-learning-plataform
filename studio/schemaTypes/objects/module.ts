import { StackIcon } from "@sanity/icons/Stack";
import { defineArrayMember, defineField, defineType } from "sanity";

export const module = defineType({
  name: "module",
  type: "object",
  icon: StackIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      description: "Leave the number out. It comes from the module's position.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "summary", type: "text", rows: 3 }),
    defineField({
      name: "lessons",
      type: "array",
      description: "In teaching order. Every lesson should cover this module's topic.",
      of: [defineArrayMember({ type: "reference", to: [{ type: "lesson" }] })],
      validation: (rule) => rule.required().min(1).unique(),
    }),
  ],
  preview: {
    select: { title: "title", lessons: "lessons" },
    prepare({ title, lessons }) {
      const count = Object.keys(lessons ?? {}).length;
      return { title, subtitle: `${count} ${count === 1 ? "lesson" : "lessons"}` };
    },
  },
});
