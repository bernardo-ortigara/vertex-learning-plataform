import { defineField } from "sanity";

/** Alternative text for an image field. Required once the image is set. */
export const altText = defineField({
  name: "alt",
  title: "Alternative text",
  type: "string",
  description: "Describes the image for screen readers.",
  validation: (rule) =>
    rule.custom((alt, context) => {
      const image = context.parent as { asset?: { _ref?: string } } | undefined;
      return !image?.asset?._ref || alt?.trim() ? true : "Describe the image";
    }),
});
