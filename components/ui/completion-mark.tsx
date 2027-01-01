import { Check } from "lucide-react";
import { Icon } from "./icon";

export type LessonStatus = "not-started" | "in-progress" | "completed";

const labels: Record<LessonStatus, string> = {
  "not-started": "Not started",
  "in-progress": "In progress",
  completed: "Completed",
};

/** The shape changes with the status, so it reads without color. */
export function CompletionMark({ status }: { status: LessonStatus }) {
  if (status === "completed") {
    return (
      <span role="img" aria-label={labels[status]} className="flex size-5 shrink-0 p-px">
        <span className="flex size-full items-center justify-center rounded-full bg-accent text-on-accent">
          <Icon icon={Check} size={12} />
        </span>
      </span>
    );
  }

  const inProgress = status === "in-progress";

  return (
    <svg
      role="img"
      aria-label={labels[status]}
      viewBox="0 0 20 20"
      className={`size-5 shrink-0 ${inProgress ? "text-accent-fill" : "text-secondary"}`}
    >
      <circle cx="10" cy="10" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      {inProgress && <path d="M10 5a5 5 0 0 1 0 10Z" fill="currentColor" />}
    </svg>
  );
}
