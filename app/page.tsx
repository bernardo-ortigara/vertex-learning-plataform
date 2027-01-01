import { ArrowRight, Star } from "lucide-react";
import Link from "next/link";
import { SanityCourseCard } from "@/components/course/sanity-course-card";
import { SiteHeader } from "@/components/layout/site-header";
import { Backdrop } from "@/components/ui/backdrop";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SearchField } from "@/components/ui/search-field";
import { getCourses } from "@/sanity/lib/data";

export default async function Home() {
  const courses = await getCourses();
  // Popular courses first. The sort is stable, so the rest stay in title order.
  const featured = courses
    .toSorted((a, b) => Number(b.popular) - Number(a.popular))
    .slice(0, 3);

  return (
    <div className="relative isolate flex flex-1 flex-col">
      <Backdrop fade className="absolute inset-x-0 top-0 -z-10 h-180" />
      <SiteHeader />

      <main className="mx-auto flex w-full max-w-288 flex-1 flex-col px-4">
        <section className="flex flex-col items-center pt-16 pb-20 text-center md:pt-24 md:pb-28">
          <Badge variant="outline">Intelligent learning</Badge>
          <h1 className="mt-6 max-w-160 text-title-2 text-balance md:text-display">
            Search your learning in plain English.
          </h1>
          <p className="mt-4 max-w-110 text-body text-balance text-secondary">
            Vertex understands what you want to learn and finds the exact lessons across all your
            courses.
          </p>
          <ButtonLink
            href="/courses"
            size="lg"
            className="mt-8"
            trailingIcon={<Icon icon={ArrowRight} size={18} />}
          >
            Explore Courses
          </ButtonLink>
          <SearchField
            action="/search"
            placeholder="Ask anything about your learning..."
            className="mt-10"
          />
        </section>

        <section aria-labelledby="courses-heading" className="flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4">
            <h2 id="courses-heading" className="text-title-3 md:text-title-2">
              All Courses
            </h2>
            <Link
              href="/courses"
              className="group hit-area focus-ring inline-flex items-center gap-1.5 rounded-xs text-label whitespace-nowrap text-accent"
            >
              <span className="group-hover:underline">View all courses</span>
              <Icon icon={ArrowRight} size={16} />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((course) => (
              <SanityCourseCard key={course._id} course={course} />
            ))}
          </div>
        </section>

        <div className="mt-16 flex items-center justify-center gap-4 md:gap-8">
          <span aria-hidden className="hidden flex-1 border-t border-subtle sm:block" />
          <p className="flex items-center gap-3 text-callout text-secondary">
            <Icon icon={Star} size={18} className="text-accent" />
            New courses and lessons added every week.
          </p>
          <span aria-hidden className="hidden flex-1 border-t border-subtle sm:block" />
        </div>
      </main>

      {/* Closes the page with the hero's backdrop, flipped. The height also clears the mobile tab bar. */}
      <Backdrop
        fade
        className="mt-8 h-[calc(10rem+env(safe-area-inset-bottom))] -scale-y-100 md:h-60"
      />
    </div>
  );
}
