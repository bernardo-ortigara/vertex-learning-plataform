import { cn } from "@/lib/cn";
import { Glass } from "../ui/glass";
import { LessonProgress } from "../ui/progress-bar";
import { CourseOutline, type CourseOutlineProps } from "./course-outline";

type CourseSidebarProps = Omit<CourseOutlineProps, "size"> & {
  title: string;
  completed: number;
  total: number;
  className?: string;
};

/** Course outline beside the video. Use OutlineSheet on small screens. */
export function CourseSidebar({
  title,
  completed,
  total,
  className,
  ...outline
}: CourseSidebarProps) {
  return (
    <Glass
      radius={20}
      className={cn("w-full max-w-86", className)}
      contentClassName="flex flex-col gap-2 p-3"
    >
      <div className="flex flex-col gap-2 px-3 py-2">
        <h2 className="text-title-3">{title}</h2>
        <LessonProgress completed={completed} total={total} />
      </div>
      <CourseOutline {...outline} />
    </Glass>
  );
}
