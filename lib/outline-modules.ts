import type { OutlineModule } from "@/components/course/course-outline";
import type { COURSE_QUERY_RESULT } from "@/sanity.types";

type SanityModules = NonNullable<COURSE_QUERY_RESULT>["modules"];

/** Sanity modules in the shape CourseOutline takes. */
export function toOutlineModules(modules: SanityModules): OutlineModule[] {
  return modules.map((module) => ({
    id: module._key,
    title: module.title,
    summary: module.summary ?? undefined,
    lessons: module.lessons.map((lesson) => ({
      id: lesson._id,
      href: `/lessons/${lesson.slug}`,
      title: lesson.title,
      durationSeconds: lesson.durationSeconds,
      freePreview: lesson.freePreview,
    })),
  }));
}
