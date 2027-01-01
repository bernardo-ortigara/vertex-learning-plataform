import type { Metadata } from "next";
import { SanityCourseCard } from "@/components/course/sanity-course-card";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { formatCount } from "@/lib/format-course";
import { getCourses } from "@/sanity/lib/data";

export const metadata: Metadata = {
  title: "All courses",
  description: "Browse every course on Vertex.",
};

export default async function CoursesPage() {
  const courses = await getCourses();

  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader current="courses" searchAction="/search" />

      <main className="mx-auto flex w-full max-w-288 flex-1 flex-col gap-8 px-4 pt-10 pb-[calc(7rem+env(safe-area-inset-bottom))] md:pt-16 md:pb-24">
        <div className="flex flex-col gap-2">
          <h1 className="text-title-2 md:text-title-1">All courses</h1>
          <p className="text-body text-secondary">{formatCount(courses.length, "course")}</p>
        </div>

        {courses.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <SanityCourseCard key={course._id} course={course} detailed headingLevel="h2" />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No courses yet"
            description="New courses will appear here as soon as they are published."
            action={<ButtonLink href="/">Back to home</ButtonLink>}
          />
        )}
      </main>
    </div>
  );
}
