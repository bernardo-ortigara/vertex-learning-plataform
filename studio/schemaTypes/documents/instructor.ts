import { UserIcon } from "@sanity/icons/User";
import { defineField, defineType } from "sanity";
import { altText } from "../objects/alt-text";

export const instructor = defineType({
  name: "instructor",
  type: "document",
  icon: UserIcon,
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "name" },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "photo", type: "image", options: { hotspot: true }, fields: [altText] }),
    defineField({
      name: "expertise",
      type: "string",
      description: "One line shown under the name, such as Senior Frontend Engineer.",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "bio", type: "blockContent" }),
  ],
  preview: { select: { title: "name", subtitle: "expertise", media: "photo" } },
});
