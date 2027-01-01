"use client";

import posthog from "posthog-js";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { formatTime } from "@/lib/format-time";
import { Badge } from "../ui/badge";
import { CompletionMark, type LessonStatus } from "../ui/completion-mark";

export type LessonRowProps = {
  href: string;
  /** Derived from order, such as "5.1". */
  number: string;
  title: string;
  durationSeconds: number;
  /** Leave out when there is no progress to show. */
  status?: LessonStatus;
  /** A label only. It does not control access. */
  freePreview?: boolean;
  current?: boolean;
  /** touch is the 52px mobile row. responsive is touch on small screens only. */
  size?: "default" | "touch" | "responsive";
};

const sizes = {
  default: "rounded-sm py-2.5",
  touch: "min-h-13 rounded-md py-2",
  responsive: "min-h-13 rounded-md py-2 md:min-h-0 md:rounded-sm md:py-2.5",
};

export function LessonRow({
  href,
  number,
  title,
  durationSeconds,
  status,
  freePreview = false,
  current = false,
  size = "default",
}: LessonRowProps) {
  const meta = current ? "text-primary" : "text-secondary";

  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      onClick={() =>
        posthog.capture("lesson_opened", {
          lesson_href: href,
          lesson_number: number,
          lesson_title: title,
          free_preview: freePreview,
          is_current: current,
        })
      }
      className={cn(
        "focus-ring flex items-center gap-3 px-3 text-primary transition-colors duration-150",
        sizes[size],
        current ? "bg-accent-subtle" : "hover:bg-hover active:bg-pressed",
      )}
    >
      {status && <CompletionMark status={status} />}
      <span className={cn("text-footnote", meta)}>{number}</span>
      <span className={cn("min-w-0 flex-1", current ? "text-label" : "text-callout")}>{title}</span>
      {freePreview && <Badge>Free preview</Badge>}
      <span className={cn("font-mono text-timestamp", meta)}>{formatTime(durationSeconds)}</span>
    </Link>
  );
}
