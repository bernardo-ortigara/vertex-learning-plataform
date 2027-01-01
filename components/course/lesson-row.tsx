import Link from "next/link";
import { cn } from "@/lib/cn";
import { formatTime } from "@/lib/format-time";
import { CompletionMark, type LessonStatus } from "../ui/completion-mark";

export type LessonRowProps = {
  href: string;
  /** Derived from order, such as "5.1". */
  number: string;
  title: string;
  durationSeconds: number;
  status?: LessonStatus;
  current?: boolean;
  /** touch is the 52px mobile row. */
  size?: "default" | "touch";
};

export function LessonRow({
  href,
  number,
  title,
  durationSeconds,
  status = "not-started",
  current = false,
  size = "default",
}: LessonRowProps) {
  const meta = current ? "text-primary" : "text-secondary";

  return (
    <Link
      href={href}
      aria-current={current ? "page" : undefined}
      className={cn(
        "focus-ring flex items-center gap-3 px-3 text-primary transition-colors duration-150",
        size === "touch" ? "min-h-13 rounded-md py-2" : "rounded-sm py-2.5",
        current ? "bg-accent-subtle" : "hover:bg-hover active:bg-pressed",
      )}
    >
      <CompletionMark status={status} />
      <span className={cn("text-footnote", meta)}>{number}</span>
      <span className={cn("min-w-0 flex-1", current ? "text-label" : "text-callout")}>{title}</span>
      <span className={cn("font-mono text-timestamp", meta)}>{formatTime(durationSeconds)}</span>
    </Link>
  );
}
