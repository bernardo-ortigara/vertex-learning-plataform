import "server-only";

import { defineQuery } from "next-sanity";

// After changing a query, run `npm run typegen` in studio/.

const courseCardFields = /* groq */ `
  _id,
  title,
  "slug": slug.current,
  summary,
  coverImage,
  level,
  price,
  "popular": coalesce(popular, false),
  studentCount,
  "category": category->{ title, "slug": slug.current },
  "moduleCount": count(modules),
  "lessonCount": count(modules[].lessons[]),
  "durationSeconds": math::sum(modules[].lessons[]->duration)
`;

const outlineFields = /* groq */ `
  _key,
  title,
  summary,
  "lessons": lessons[]->{
    _id,
    title,
    "slug": slug.current,
    "durationSeconds": duration,
    "freePreview": coalesce(freePreview, false)
  }
`;

const instructorFields = /* groq */ `
  _id,
  name,
  "slug": slug.current,
  photo,
  expertise
`;

export const COURSES_QUERY = defineQuery(`
  *[_type == "course" && defined(slug.current)] | order(title asc) {
    ${courseCardFields},
    "instructor": instructor->{ name, "slug": slug.current, photo }
  }
`);

export const COURSE_QUERY = defineQuery(`
  *[_type == "course" && slug.current == $slug][0] {
    ${courseCardFields},
    learningOutcomes[]{ _key, icon, title, description },
    "instructor": instructor->{ ${instructorFields} },
    "modules": modules[]{ ${outlineFields} }
  }
`);

export const LESSON_QUERY = defineQuery(`
  *[_type == "lesson" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    videoUrl,
    thumbnail,
    "durationSeconds": duration,
    "freePreview": coalesce(freePreview, false),
    studentCount,
    keyPoints,
    notes,
    proTip,
    resources[]{ _key, type, title, description, url },
    "course": *[_type == "course" && references(^._id)] | order(_createdAt asc) [0] {
      _id,
      title,
      "slug": slug.current,
      "instructor": instructor->{ ${instructorFields} },
      "modules": modules[]{ ${outlineFields} }
    }
  }
`);

export const INSTRUCTORS_QUERY = defineQuery(`
  *[_type == "instructor" && defined(slug.current)] | order(name asc) {
    ${instructorFields},
    "courseCount": count(*[_type == "course" && instructor._ref == ^._id])
  }
`);

export const INSTRUCTOR_QUERY = defineQuery(`
  *[_type == "instructor" && slug.current == $slug][0] {
    ${instructorFields},
    bio,
    "courses": *[_type == "course" && instructor._ref == ^._id] | order(title asc) {
      ${courseCardFields},
      "instructor": instructor->{ name, "slug": slug.current, photo }
    }
  }
`);

export const CATEGORIES_QUERY = defineQuery(`
  *[_type == "category" && defined(slug.current)] | order(title asc) {
    _id,
    title,
    "slug": slug.current,
    description,
    "courseCount": count(*[_type == "course" && category._ref == ^._id])
  }
`);

export const COURSE_SLUGS_QUERY = defineQuery(`
  *[_type == "course" && defined(slug.current)]{ "slug": slug.current }
`);

export const LESSON_SLUGS_QUERY = defineQuery(`
  *[_type == "lesson" && defined(slug.current)]{ "slug": slug.current }
`);

export const INSTRUCTOR_SLUGS_QUERY = defineQuery(`
  *[_type == "instructor" && defined(slug.current)]{ "slug": slug.current }
`);
