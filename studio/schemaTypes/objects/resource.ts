import { LinkIcon } from "@sanity/icons/Link";
import { defineField, defineType } from "sanity";

export const resource = defineType({
  name: "resource",
  type: "object",
  icon: LinkIcon,
  fields: [
    defineField({
      name: "type",
      type: "string",
      options: {
        list: [
          { title: "Document", value: "document" },
          { title: "Link", value: "link" },
          { title: "Code", value: "code" },
          { title: "Download", value: "download" },
        ],
        layout: "radio",
        direction: "horizontal",
      },
      initialValue: "link",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "description", type: "string" }),
    defineField({
      name: "url",
      title: "URL",
      type: "url",
      validation: (rule) => rule.required().uri({ scheme: ["http", "https"] }),
    }),
  ],
  preview: { select: { title: "title", subtitle: "url" } },
});
