import { PlayIcon } from "@sanity/icons/Play";
import { defineArrayMember, defineField, defineType } from "sanity";
import { altText } from "../objects/alt-text";

/** Domains of the supported video providers. Subdomains count too. */
const videoDomains = [
  "youtube.com",
  "youtube-nocookie.com",
  "youtu.be",
  "vimeo.com",
  "mediadelivery.net",
];

function isSupportedVideoUrl(value: string) {
  if (!URL.canParse(value)) return false;
  const { protocol, hostname } = new URL(value);
  return (
    protocol === "https:" &&
    videoDomains.some((domain) => hostname === domain || hostname.endsWith(`.${domain}`))
  );
}

export const lesson = defineType({
  name: "lesson",
  type: "document",
  icon: PlayIcon,
  groups: [
    { name: "details", default: true },
    { name: "video" },
    { name: "notes" },
  ],
  fields: [
    defineField({
      name: "title",
      type: "string",
      group: "details",
      description: "Name the exact concept taught. Search ranks title matches first.",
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
      name: "videoUrl",
      title: "Video URL",
      type: "url",
      group: "video",
      description: "An https link to a YouTube, Vimeo or Bunny video.",
      validation: (rule) =>
        rule
          .required()
          .custom((value) =>
            !value || isSupportedVideoUrl(value)
              ? true
              : "Use an https link from YouTube, Vimeo or Bunny",
          ),
    }),
    defineField({
      name: "poster",
      type: "image",
      group: "video",
      options: { hotspot: true },
      fields: [altText],
    }),
    defineField({
      name: "durationSeconds",
      title: "Duration in seconds",
      type: "number",
      group: "video",
      validation: (rule) => rule.required().integer().positive(),
    }),
    defineField({
      name: "freePreview",
      type: "boolean",
      group: "details",
      description: "Shows a label only. It does not control access.",
      initialValue: false,
    }),
    defineField({
      name: "studentCount",
      type: "number",
      group: "details",
      description: "For display only.",
      validation: (rule) => rule.integer().min(0),
    }),
    defineField({
      name: "keyPoints",
      type: "array",
      group: "notes",
      description: "Completes the sentence: In this lesson you will...",
      of: [defineArrayMember({ type: "string" })],
      validation: (rule) => rule.unique(),
    }),
    defineField({ name: "notes", type: "blockContent", group: "notes" }),
    defineField({ name: "proTip", type: "text", rows: 3, group: "notes" }),
    defineField({
      name: "resources",
      type: "array",
      group: "notes",
      of: [defineArrayMember({ type: "resource" })],
    }),
  ],
  preview: { select: { title: "title", subtitle: "slug.current", media: "poster" } },
});
