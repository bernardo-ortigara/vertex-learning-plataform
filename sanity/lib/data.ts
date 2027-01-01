import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { client } from "./client";
import {
  CATEGORIES_QUERY,
  COURSES_QUERY,
  COURSE_QUERY,
  COURSE_SLUGS_QUERY,
  INSTRUCTORS_QUERY,
  INSTRUCTOR_QUERY,
  INSTRUCTOR_SLUGS_QUERY,
  LESSON_QUERY,
  LESSON_SLUGS_QUERY,
} from "./queries";

/** On every cached read, so one revalidation can refresh all content. */
const CONTENT_TAG = "sanity";

/** Every course, as catalog card data. */
export async function getCourses() {
  "use cache";
  cacheLife("minutes");
  cacheTag(CONTENT_TAG);
  return client.fetch(COURSES_QUERY);
}

/** One course with its ordered modules and lessons, or null. */
export async function getCourse(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag(CONTENT_TAG);
  return client.fetch(COURSE_QUERY, { slug });
}

/** One lesson with its parent course and outline, or null. */
export async function getLesson(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag(CONTENT_TAG);
  return client.fetch(LESSON_QUERY, { slug });
}

export async function getInstructors() {
  "use cache";
  cacheLife("minutes");
  cacheTag(CONTENT_TAG);
  return client.fetch(INSTRUCTORS_QUERY);
}

/** One instructor with their courses, or null. */
export async function getInstructor(slug: string) {
  "use cache";
  cacheLife("minutes");
  cacheTag(CONTENT_TAG);
  return client.fetch(INSTRUCTOR_QUERY, { slug });
}

export async function getCategories() {
  "use cache";
  cacheLife("minutes");
  cacheTag(CONTENT_TAG);
  return client.fetch(CATEGORIES_QUERY);
}

export async function getCourseSlugs() {
  "use cache";
  cacheLife("minutes");
  cacheTag(CONTENT_TAG);
  return client.fetch(COURSE_SLUGS_QUERY);
}

export async function getLessonSlugs() {
  "use cache";
  cacheLife("minutes");
  cacheTag(CONTENT_TAG);
  return client.fetch(LESSON_SLUGS_QUERY);
}

export async function getInstructorSlugs() {
  "use cache";
  cacheLife("minutes");
  cacheTag(CONTENT_TAG);
  return client.fetch(INSTRUCTOR_SLUGS_QUERY);
}
