import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export const metadata: Metadata = { title: "Course not found" };

export default function CourseNotFound() {
  return (
    <div className="flex flex-1 flex-col">
      <SiteHeader current="courses" searchAction="/search" />
      <main className="flex flex-1 items-center pb-[calc(7rem+env(safe-area-inset-bottom))] md:pb-16">
        <EmptyState
          headingLevel="h1"
          title="We couldn't find that course"
          description="It may have been moved or removed. Browse the catalog to find another."
          action={<ButtonLink href="/courses">Browse all courses</ButtonLink>}
        />
      </main>
    </div>
  );
}
