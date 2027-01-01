import { CodeBlockIcon } from "@sanity/icons/CodeBlock";
import { defineField, defineType } from "sanity";

export const codeBlock = defineType({
  name: "codeBlock",
  type: "object",
  icon: CodeBlockIcon,
  fields: [
    defineField({
      name: "language",
      type: "string",
      description: "For example: tsx, bash or json.",
    }),
    defineField({
      name: "code",
      type: "text",
      rows: 10,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: { title: "code", subtitle: "language" },
  },
});
