import type { ReactElement } from "react";
import { LessonProgress } from "../ui/progress-bar";
import { Sheet } from "../ui/sheet";
import { CourseOutline, type CourseOutlineProps } from "./course-outline";

type OutlineSheetProps = Omit<CourseOutlineProps, "size"> & {
  trigger: ReactElement;
  title: string;
  completed: number;
  total: number;
};

/** The course outline on mobile. */
export function OutlineSheet({ trigger, title, completed, total, ...outline }: OutlineSheetProps) {
  return (
    <Sheet trigger={trigger} title={title}>
      <LessonProgress completed={completed} total={total} />
      <CourseOutline {...outline} size="touch" />
    </Sheet>
  );
}
