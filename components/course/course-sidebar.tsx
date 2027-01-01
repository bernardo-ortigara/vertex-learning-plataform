import { cn } from "@/lib/cn";
import { formatCount } from "@/lib/format-course";
import { Glass } from "../ui/glass";
import { LessonProgress } from "../ui/progress-bar";
import { CourseOutline, type CourseOutlineProps } from "./course-outline";

type CourseSidebarProps = Omit<CourseOutlineProps, "size"> & {
  title: string;
  /** Leave out when there is no progress to show. */
  completed?: number;
  total: number;
  className?: string;
  contentClassName?: string;
};

/** Course outline beside the video. Use OutlineSheet on small screens. */
export function CourseSidebar({
  title,
  completed,
  total,
  className,
  contentClassName,
  ...outline
}: CourseSidebarProps) {
  return (
    <Glass
      radius={20}
      className={cn("w-full max-w-86", className)}
      contentClassName={cn("flex flex-col gap-2 p-3", contentClassName)}
    >
      <div className="flex flex-col gap-2 px-3 py-2">
        <h2 className="text-title-3">{title}</h2>
        {completed === undefined ? (
          <p className="text-footnote text-secondary">{formatCount(total, "lesson")}</p>
        ) : (
          <LessonProgress completed={completed} total={total} />
        )}
      </div>
      <CourseOutline {...outline} />
    </Glass>
  );
}
