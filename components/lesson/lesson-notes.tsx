import Link from "next/link";
import { PortableText, type PortableTextComponents } from "next-sanity";
import type { BlockContent } from "@/sanity.types";
import { SanityImage } from "../ui/sanity-image";

type NotesImage = Extract<BlockContent[number], { _type: "image" }>;
type NotesCode = Extract<BlockContent[number], { _type: "codeBlock" }>;

const linkStyle = "focus-ring rounded-xs text-accent underline underline-offset-2";

/** Covers everything authors can add in studio/schemaTypes/objects/block-content.ts. */
const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p>{children}</p>,
    h2: ({ children }) => <h2 className="mt-3 text-title-3">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-2 text-headline">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-strong pl-4 text-secondary">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc space-y-1.5 pl-5">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal space-y-1.5 pl-5">{children}</ol>,
  },
  marks: {
    strong: ({ children }) => <strong className="font-semibold">{children}</strong>,
    code: ({ children }) => (
      <code className="rounded-xs bg-sunken px-1.5 py-0.5 font-mono text-callout">{children}</code>
    ),
    link: ({ children, value }) => {
      const href: string = value?.href ?? "";
      return href.startsWith("/") || href.startsWith("#") ? (
        <Link href={href} className={linkStyle}>
          {children}
        </Link>
      ) : (
        <a href={href} target="_blank" rel="noopener noreferrer" className={linkStyle}>
          {children}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      );
    },
  },
  types: {
    image: ({ value }: { value: NotesImage }) => {
      if (!value.asset) return null;
      // Asset IDs carry the image's size, such as image-abc-1600x900-png.
      const size = /-(\d+)x(\d+)-/.exec(value.asset._ref);
      return (
        <div
          className="relative overflow-hidden rounded-md"
          style={{ aspectRatio: size ? `${size[1]} / ${size[2]}` : "16 / 9" }}
        >
          <SanityImage
            image={value}
            alt={value.alt ?? ""}
            sizes="(min-width: 1024px) 48rem, 100vw"
          />
        </div>
      );
    },
    codeBlock: ({ value }: { value: NotesCode }) => (
      <pre
        // Long lines scroll, so the block has to be reachable by keyboard.
        tabIndex={0}
        aria-label={value.language ? `Code, ${value.language}` : "Code"}
        role="region"
        className="focus-ring overflow-x-auto rounded-md bg-sunken p-4 font-mono text-callout"
      >
        <code>{value.code}</code>
      </pre>
    ),
  },
};

export function LessonNotes({ value }: { value: BlockContent }) {
  return (
    <div className="flex flex-col gap-4 text-body">
      <PortableText value={value} components={components} />
    </div>
  );
}
