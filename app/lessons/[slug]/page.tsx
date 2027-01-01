import { Check, ChevronDown, ChevronLeft, Clock, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { type ReactNode, Suspense } from "react";
import { CourseSidebar } from "@/components/course/course-sidebar";
import { InstructorCard } from "@/components/course/instructor-card";
import { OutlineSheet } from "@/components/course/outline-sheet";
import { ProTip } from "@/components/course/pro-tip";
import { ResourceRow } from "@/components/course/resource-row";
import { SiteHeader } from "@/components/layout/site-header";
import { LessonNotes } from "@/components/lesson/lesson-notes";
import { LessonVideo } from "@/components/lesson/lesson-video";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SanityImage } from "@/components/ui/sanity-image";
import { Tabs } from "@/components/ui/tabs";
import { formatCount } from "@/lib/format-course";
import { formatTime } from "@/lib/format-time";
import { toOutlineModules } from "@/lib/outline-modules";
import { getLesson, getLessonSlugs } from "@/sanity/lib/data";
import type { LESSON_QUERY_RESULT } from "@/sanity.types";

type Lesson = NonNullable<LESSON_QUERY_RESULT>;

export async function generateStaticParams() {
  return getLessonSlugs();
}

export async function generateMetadata({
  params,
}: PageProps<"/lessons/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const lesson = await getLesson(slug);
  // The not-found state sets its own title.
  if (!lesson) return {};

  return {
    title: lesson.title,
    description: lesson.course
      ? `${lesson.title}, a lesson in ${lesson.course.title}.`
      : `${lesson.title}, a lesson on Vertex.`,
  };
}

export default function LessonPage({ params }: PageProps<"/lessons/[slug]">) {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader current="courses" searchAction="/search" />

      {/* The slug is only known per link, so the page frame shows first when navigating here. */}
      <Suspense fallback={<LessonLoading />}>
        {params.then(({ slug }) => (
          <LessonDetails slug={slug} />
        ))}
      </Suspense>
    </div>
  );
}

function LessonLoading() {
  return (
    <main aria-busy className="min-h-dvh flex-1">
      <p className="sr-only">Loading lesson</p>
    </main>
  );
}

/** Numbers come from the lesson's place in the course. They are not stored. */
function findPosition(lesson: Lesson) {
  const modules = lesson.course?.modules ?? [];
  for (const [moduleIndex, module] of modules.entries()) {
    const lessonIndex = module.lessons.findIndex(({ _id }) => _id === lesson._id);
    if (lessonIndex !== -1) {
      return { number: `${moduleIndex + 1}.${lessonIndex + 1}`, moduleTitle: module.title };
    }
  }
  return null;
}

async function LessonDetails({ slug }: { slug: string }) {
  const lesson = await getLesson(slug);
  if (!lesson) notFound();

  const { course, studentCount } = lesson;
  const position = findPosition(lesson);
  const outline = course && {
    title: course.title,
    total: course.modules.reduce((sum, module) => sum + module.lessons.length, 0),
    modules: toOutlineModules(course.modules),
    currentLessonId: lesson._id,
  };
  const tabs = getTabs(lesson);

  return (
    <main className="mx-auto grid w-full max-w-288 flex-1 items-start gap-8 px-4 pt-4 pb-[calc(7rem+env(safe-area-inset-bottom))] md:pt-8 md:pb-24 lg:grid-cols-[minmax(0,1fr)_21.5rem]">
      <div className="flex min-w-0 flex-col gap-5 md:gap-6">
        <LessonVideo videoUrl={lesson.videoUrl} title={lesson.title} />

        <div className="flex flex-col items-start">
          {course && (
            <Link
              href={`/courses/${course.slug}`}
              className="group hit-area focus-ring mb-4 inline-flex items-center gap-1 rounded-xs text-label text-accent"
            >
              <Icon icon={ChevronLeft} size={16} />
              <span className="group-hover:underline">{course.title}</span>
            </Link>
          )}
          {position && (
            <p className="mb-1 text-footnote text-secondary">
              Lesson {position.number} in {position.moduleTitle}
            </p>
          )}
          <h1 className="text-title-2 text-balance">{lesson.title}</h1>
          <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-callout text-secondary">
            <li className="flex items-center gap-1.5">
              <Icon icon={Clock} size={16} />
              <span className="sr-only">Duration: </span>
              <span className="font-mono text-timestamp">{formatTime(lesson.durationSeconds)}</span>
            </li>
            {studentCount !== null && (
              <li className="flex items-center gap-1.5">
                <Icon icon={Users} size={16} />
                {formatCount(studentCount, "student")}
              </li>
            )}
            {lesson.freePreview && (
              <li>
                <Badge>Free preview</Badge>
              </li>
            )}
          </ul>
        </div>

        {outline && (
          <div className="lg:hidden">
            <OutlineSheet
              {...outline}
              trigger={
                <Button
                  variant="ghost"
                  size="lg"
                  className="w-full bg-surface"
                  trailingIcon={<Icon icon={ChevronDown} size={16} />}
                >
                  Course outline, {formatCount(outline.total, "lesson")}
                </Button>
              }
            />
          </div>
        )}

        {tabs.length > 0 && <Tabs label="Lesson content" items={tabs} />}

        {course && (
          <section aria-labelledby="instructor-heading" className="mt-6 flex flex-col gap-4">
            <h2 id="instructor-heading" className="text-title-3">
              Your instructor
            </h2>
            <InstructorCard
              href={`/instructors/${course.instructor.slug}`}
              name={course.instructor.name}
              expertise={course.instructor.expertise.join(", ")}
              photo={
                course.instructor.photo?.asset && (
                  <SanityImage image={course.instructor.photo} alt="" sizes="56px" />
                )
              }
            />
          </section>
        )}
      </div>

      {outline && (
        <aside aria-label="Course outline" className="sticky top-22 hidden lg:block">
          <CourseSidebar
            {...outline}
            contentClassName="max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain"
          />
        </aside>
      )}
    </main>
  );
}

/** Leaves out any tab with nothing in it. */
function getTabs({ notes, proTip, keyPoints, resources }: Lesson) {
  const tabs: Array<{ value: string; label: string; content: ReactNode }> = [];

  if (notes?.length || proTip) {
    tabs.push({
      value: "notes",
      label: "Notes",
      content: (
        <div className="flex flex-col gap-5">
          {notes && <LessonNotes value={notes} />}
          {proTip && <ProTip>{proTip}</ProTip>}
        </div>
      ),
    });
  }

  if (keyPoints?.length) {
    tabs.push({
      value: "key-points",
      label: "Key points",
      content: (
        <div className="flex flex-col gap-4">
          <h2 className="text-title-3">In this lesson you will</h2>
          <ul className="flex flex-col gap-3 text-body">
            {keyPoints.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <Icon icon={Check} size={18} className="mt-1 text-accent" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      ),
    });
  }

  if (resources?.length) {
    tabs.push({
      value: "resources",
      label: "Resources",
      content: (
        <ul className="flex flex-col gap-2">
          {resources.map((resource) => (
            <li key={resource._key}>
              <ResourceRow
                href={resource.url}
                type={resource.type}
                title={resource.title}
                description={resource.description ?? undefined}
              />
            </li>
          ))}
        </ul>
      ),
    });
  }

  return tabs;
}
