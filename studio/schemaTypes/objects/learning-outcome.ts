import { CheckmarkCircleIcon } from "@sanity/icons/CheckmarkCircle";
import { defineField, defineType } from "sanity";

export const learningOutcome = defineType({
  name: "learningOutcome",
  type: "object",
  icon: CheckmarkCircleIcon,
  fields: [
    defineField({
      name: "icon",
      type: "string",
      // The web app maps each value to an icon.
      options: {
        list: [
          { title: "Rocket", value: "rocket" },
          { title: "Code", value: "code" },
          { title: "Layers", value: "layers" },
          { title: "Database", value: "database" },
          { title: "Shield", value: "shield" },
          { title: "Gauge", value: "gauge" },
          { title: "Cloud", value: "cloud" },
          { title: "Terminal", value: "terminal" },
          { title: "Workflow", value: "workflow" },
          { title: "Sparkles", value: "sparkles" },
          { title: "Puzzle", value: "puzzle" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "description",
      type: "text",
      rows: 2,
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: "title", subtitle: "description" } },
});
