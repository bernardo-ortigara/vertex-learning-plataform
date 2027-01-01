"use client";

import posthog from "posthog-js";
import type { ComponentProps } from "react";
import { ButtonLink } from "../ui/button";

type StartCourseLinkProps = ComponentProps<typeof ButtonLink> & {
  courseSlug: string;
  courseTitle: string;
};

/** ButtonLink that records course_started when the learner begins a course. */
export function StartCourseLink({ courseSlug, courseTitle, ...props }: StartCourseLinkProps) {
  return (
    <ButtonLink
      {...props}
      onClick={(event) => {
        posthog.capture("course_started", {
          course_slug: courseSlug,
          course_title: courseTitle,
        });
        props.onClick?.(event);
      }}
    />
  );
}
