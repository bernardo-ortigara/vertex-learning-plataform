import { cn } from "@/lib/cn";

type ProgressBarProps = { value: number; max: number; label: string; className?: string };

/** Always pair with a text value, such as "6 of 24 lessons". */
export function ProgressBar({ value, max, label, className }: ProgressBarProps) {
  const clamped = Math.min(Math.max(value, 0), max);
  const percent = max > 0 ? (clamped / max) * 100 : 0;

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={clamped}
      aria-valuetext={`${clamped} of ${max}`}
      className={cn("h-1 w-full overflow-hidden rounded-full bg-sunken", className)}
    >
      <div className="h-full rounded-full bg-accent" style={{ width: `${percent}%` }} />
    </div>
  );
}

/** The bar with its text, as used on course cards, the sidebar and the outline sheet. */
export function LessonProgress({
  completed,
  total,
  className,
}: {
  completed: number;
  total: number;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <ProgressBar value={completed} max={total} label="Course progress" />
      <p className="text-footnote text-secondary">
        {completed} of {total} lessons
      </p>
    </div>
  );
}
