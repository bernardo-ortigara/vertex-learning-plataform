"use client";

import { type ReactElement, useLayoutEffect, useState } from "react";
import { LessonProgress } from "../ui/progress-bar";
import { Sheet } from "../ui/sheet";
import { CourseOutline, type CourseOutlineProps } from "./course-outline";

type OutlineSheetProps = Omit<CourseOutlineProps, "size"> & {
  trigger: ReactElement;
  title: string;
  /** Leave out when there is no progress to show. */
  completed?: number;
  total: number;
};

/** The course outline on mobile. */
export function OutlineSheet({ trigger, title, completed, total, ...outline }: OutlineSheetProps) {
  const [open, setOpen] = useState(false);

  // Next.js keeps the last few pages mounted but hidden, so close the sheet when its page is left.
  useLayoutEffect(() => () => setOpen(false), []);

  return (
    <Sheet trigger={trigger} title={title} open={open} onOpenChange={setOpen}>
      {completed !== undefined && <LessonProgress completed={completed} total={total} />}
      <CourseOutline {...outline} size="touch" />
    </Sheet>
  );
}
