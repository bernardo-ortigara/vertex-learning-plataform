import { formatCourseDuration, formatLevel, formatPrice } from "@/lib/format-course";
import type { COURSES_QUERY_RESULT } from "@/sanity.types";
import { SanityImage } from "../ui/sanity-image";
import { CourseCard } from "./course-card";

type SanityCourseCardProps = {
  course: COURSES_QUERY_RESULT[number];
  /** Adds the instructor, price and Popular badge. */
  detailed?: boolean;
  headingLevel?: "h2" | "h3";
};

/** A CourseCard filled from Sanity, sized for the three column course grid. */
export function SanityCourseCard({
  course,
  detailed = false,
  headingLevel,
}: SanityCourseCardProps) {
  return (
    <CourseCard
      href={`/courses/${course.slug}`}
      headingLevel={headingLevel}
      title={course.title}
      summary={course.summary}
      level={formatLevel(course.level)}
      moduleCount={course.moduleCount}
      duration={formatCourseDuration(course.durationSeconds)}
      instructorName={detailed ? course.instructor.name : undefined}
      price={detailed ? formatPrice(course.price) : undefined}
      popular={detailed && course.popular}
      cover={
        course.coverImage?.asset && (
          <SanityImage
            image={course.coverImage}
            alt=""
            sizes="(min-width: 1024px) 23rem, (min-width: 640px) 50vw, 100vw"
          />
        )
      }
    />
  );
}
