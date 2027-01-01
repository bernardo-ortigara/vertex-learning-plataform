"use client";

import { Accordion } from "@base-ui/react/accordion";
import type { LessonStatus } from "../ui/completion-mark";
import { LessonRow, type LessonRowProps } from "./lesson-row";
import { ModuleHeader } from "./module-header";

export type OutlineModule = {
  id: string;
  title: string;
  summary?: string;
  lessons: Array<{
    id: string;
    href: string;
    title: string;
    durationSeconds: number;
    /** Leave out on every lesson when there is no progress to show. */
    status?: LessonStatus;
    freePreview?: boolean;
  }>;
};

export type CourseOutlineProps = {
  /** In course order. Module and lesson numbers come from it. */
  modules: OutlineModule[];
  currentLessonId?: string;
  /** Starts open when no lesson is current. */
  defaultOpenModuleId?: string;
  size?: LessonRowProps["size"];
  /** Number of the first module, when the list is only part of a course. */
  firstModuleNumber?: number;
};

/** Collapsible module list shared by the course page, CourseSidebar and OutlineSheet. */
export function CourseOutline({
  modules,
  currentLessonId,
  defaultOpenModuleId,
  size = "default",
  firstModuleNumber = 1,
}: CourseOutlineProps) {
  const current = modules.find((module) =>
    module.lessons.some((lesson) => lesson.id === currentLessonId),
  );
  const openModuleId = current?.id ?? defaultOpenModuleId;

  return (
    <Accordion.Root
      multiple
      defaultValue={openModuleId ? [openModuleId] : []}
      className="flex flex-col gap-2"
    >
      {modules.map((module, moduleIndex) => {
        const moduleNumber = firstModuleNumber + moduleIndex;
        const hasProgress = module.lessons.some((lesson) => lesson.status);

        return (
          <Accordion.Item key={module.id} value={module.id}>
            <Accordion.Header>
              <Accordion.Trigger className="focus-ring block w-full rounded-sm transition-colors duration-150 hover:bg-hover active:bg-pressed">
                <ModuleHeader
                  number={moduleNumber}
                  title={module.title}
                  completed={
                    hasProgress
                      ? module.lessons.filter((l) => l.status === "completed").length
                      : undefined
                  }
                  total={module.lessons.length}
                />
              </Accordion.Trigger>
            </Accordion.Header>
            {/* The clip margin leaves room for focus rings. */}
            <Accordion.Panel className="h-(--accordion-panel-height) [overflow-clip-margin:4px] overflow-clip transition-[height] duration-430 ease-spring data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none">
              {module.summary && (
                <p className="max-w-150 px-3 pt-1 pb-2 text-callout text-secondary">
                  {module.summary}
                </p>
              )}
              <ol className="flex flex-col gap-0.5 pt-2">
                {module.lessons.map((lesson, lessonIndex) => (
                  <li key={lesson.id}>
                    <LessonRow
                      href={lesson.href}
                      number={`${moduleNumber}.${lessonIndex + 1}`}
                      title={lesson.title}
                      durationSeconds={lesson.durationSeconds}
                      status={lesson.status}
                      freePreview={lesson.freePreview}
                      current={lesson.id === currentLessonId}
                      size={size}
                    />
                  </li>
                ))}
              </ol>
            </Accordion.Panel>
          </Accordion.Item>
        );
      })}
    </Accordion.Root>
  );
}
