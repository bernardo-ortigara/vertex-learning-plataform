import { UserIcon } from "@sanity/icons/User";
import { defineArrayMember, defineField, defineType } from "sanity";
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
      type: "array",
      description: "Short topics, such as React or Web performance.",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.required().min(1).unique(),
    }),
    defineField({ name: "bio", type: "blockContent" }),
  ],
  preview: { select: { title: "name", subtitle: "expertise.0", media: "photo" } },
});
