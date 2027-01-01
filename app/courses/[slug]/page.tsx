import {
  ArrowRight,
  ChartNoAxesColumnIncreasing,
  ChevronLeft,
  Clock,
  Layers,
  type LucideIcon,
  PlayCircle,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CourseOutline } from "@/components/course/course-outline";
import { StartCourseLink } from "@/components/course/start-course-link";
import { InstructorCard } from "@/components/course/instructor-card";
import { OutcomeCard } from "@/components/course/outcome-card";
import { OutcomeIcon } from "@/components/course/outcome-icon";
import { SiteHeader } from "@/components/layout/site-header";
import { Backdrop } from "@/components/ui/backdrop";
import { Badge } from "@/components/ui/badge";
import { CoverArt } from "@/components/ui/cover-art";
import { Icon } from "@/components/ui/icon";
import { SanityImage } from "@/components/ui/sanity-image";
import { formatCount, formatCourseDuration, formatLevel, formatPrice } from "@/lib/format-course";
import { getCourse, getCourseSlugs } from "@/sanity/lib/data";

export async function generateStaticParams() {
  return getCourseSlugs();
}

export async function generateMetadata({
  params,
}: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourse(slug);
  // The not-found state sets its own title.
  if (!course) return {};

  return { title: course.title, description: course.summary };
}

export default function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  return (
    <div className="relative isolate flex flex-1 flex-col">
      <Backdrop fade className="absolute inset-x-0 top-0 -z-10 h-150" />
      <SiteHeader current="courses" searchAction="/search" />

      {/* The slug is only known per link, so the page frame shows first when navigating here. */}
      <Suspense fallback={<CourseLoading />}>
        {params.then(({ slug }) => (
          <CourseDetails slug={slug} />
        ))}
      </Suspense>
    </div>
  );
}

function CourseLoading() {
  return (
    <main aria-busy className="min-h-dvh flex-1">
      <p className="sr-only">Loading course</p>
    </main>
  );
}

async function CourseDetails({ slug }: { slug: string }) {
  const course = await getCourse(slug);
  if (!course) notFound();

  const { coverImage, instructor, learningOutcomes, studentCount } = course;
  const firstLesson = course.modules.flatMap((module) => module.lessons)[0];

  const facts: Array<{ icon: LucideIcon; text: string }> = [
    { icon: ChartNoAxesColumnIncreasing, text: formatLevel(course.level) },
    { icon: Layers, text: formatCount(course.moduleCount, "module") },
    { icon: PlayCircle, text: formatCount(course.lessonCount, "lesson") },
    { icon: Clock, text: formatCourseDuration(course.durationSeconds) },
  ];
  if (studentCount !== null) {
    facts.push({ icon: Users, text: formatCount(studentCount, "student") });
  }

  return (
    <main className="mx-auto flex w-full max-w-288 flex-1 flex-col gap-16 px-4 pt-10 pb-[calc(7rem+env(safe-area-inset-bottom))] md:gap-20 md:pt-16 md:pb-24">
      <section className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-16">
        <div className="flex flex-col items-start">
          <Link
            href="/courses"
            className="group hit-area focus-ring inline-flex items-center gap-1 rounded-xs text-label text-accent"
          >
            <Icon icon={ChevronLeft} size={16} />
            <span className="group-hover:underline">All courses</span>
          </Link>
          <div className="mt-6 flex flex-wrap gap-2">
            <Badge>{course.category.title}</Badge>
            {course.popular && <Badge variant="outline">Popular</Badge>}
          </div>
          <h1 className="mt-4 text-title-2 text-balance md:text-title-1">{course.title}</h1>
          <p className="mt-4 max-w-150 text-body text-pretty text-secondary">{course.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2.5 text-callout text-secondary">
            {facts.map(({ icon, text }) => (
              <li key={text} className="flex items-center gap-1.5">
                <Icon icon={icon} size={16} />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full rounded-lg border border-subtle bg-surface p-1.5">
          <div className="relative aspect-video overflow-hidden rounded-md">
            {coverImage?.asset ? (
              <SanityImage
                image={coverImage}
                alt={coverImage.alt ?? ""}
                sizes="(min-width: 1024px) 25rem, 100vw"
                preload
              />
            ) : (
              <CoverArt />
            )}
          </div>
          <div className="flex flex-col gap-4 px-3 pt-4 pb-3">
            <p className="text-title-2">
              <span className="sr-only">Price: </span>
              {formatPrice(course.price)}
            </p>
            {firstLesson && (
              <StartCourseLink
                courseSlug={slug}
                courseTitle={course.title}
                href={`/lessons/${firstLesson.slug}`}
                size="lg"
                trailingIcon={<Icon icon={ArrowRight} size={18} />}
              >
                Start course
              </StartCourseLink>
            )}
          </div>
        </div>
      </section>

      {learningOutcomes && learningOutcomes.length > 0 && (
        <section aria-labelledby="outcomes-heading" className="flex flex-col gap-6">
          <h2 id="outcomes-heading" className="text-title-3 md:text-title-2">
            What you&apos;ll learn
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {learningOutcomes.map((outcome) => (
              <OutcomeCard
                key={outcome._key}
                icon={<OutcomeIcon name={outcome.icon} />}
                title={outcome.title}
                description={outcome.description}
              />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="content-heading" className="flex flex-col gap-6">
        <h2 id="content-heading" className="text-title-3 md:text-title-2">
          Course content
        </h2>
        <div className="rounded-lg border border-subtle bg-surface p-2 md:p-3">
          <CourseOutline
            size="responsive"
            defaultOpenModuleId={course.modules[0]?._key}
            modules={course.modules.map((module) => ({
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
            }))}
          />
        </div>
      </section>

      <section aria-labelledby="instructor-heading" className="flex flex-col gap-6">
        <h2 id="instructor-heading" className="text-title-3 md:text-title-2">
          Your instructor
        </h2>
        <div className="w-full max-w-140">
          <InstructorCard
            href={`/instructors/${instructor.slug}`}
            name={instructor.name}
            expertise={instructor.expertise.join(", ")}
            photo={
              instructor.photo?.asset && (
                <SanityImage image={instructor.photo} alt="" sizes="56px" />
              )
            }
          />
        </div>
      </section>
    </main>
  );
}
