import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/*
 * Parts shared by the two result cards. Each card is a size container: it stacks, with a
 * full-width action, until it is 672px wide and then takes the desktop layout.
 */

export const resultCardClass =
  "focus-ring-within group relative rounded-lg border border-subtle bg-surface transition-[border-color,box-shadow] duration-150 hover:border-strong hover:shadow-raised";

type ResultHeadingProps = {
  icon: ReactNode;
  kind: string;
  course: string;
  title: string;
  description: string;
};

export function ResultHeading({ icon, kind, course, title, description }: ResultHeadingProps) {
  return (
    <>
      <p className="flex items-center gap-1.5 text-footnote">
        <span className="text-secondary">{icon}</span>
        {kind}
        <span className="truncate text-secondary">{course}</span>
      </p>
      <div className="flex flex-col gap-1">
        <h3 className="text-title-3">{title}</h3>
        <p className="text-callout text-secondary">{description}</p>
      </div>
    </>
  );
}

type ResultActionProps = {
  href: string;
  label: string;
  /** Tells links with the same label apart for screen readers. */
  title: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  className?: string;
};

/** The card's only link. Its target covers the whole card. */
export function ResultAction({
  href,
  label,
  title,
  leadingIcon,
  trailingIcon,
  className,
}: ResultActionProps) {
  return (
    <Link
      href={href}
      className={cn(
        "flex h-11 items-center justify-center gap-2 rounded-md bg-accent-subtle px-6 text-label whitespace-nowrap text-accent transition-colors duration-150 after:absolute after:inset-0 after:rounded-lg",
        "@2xl:h-9 @2xl:rounded-full @2xl:bg-transparent @2xl:px-4 @2xl:group-hover:bg-hover",
        className,
      )}
    >
      {leadingIcon}
      {label}
      <span className="sr-only">: {title}</span>
      {trailingIcon}
    </Link>
  );
}
