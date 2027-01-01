# Sanity content model, Studio and data layer

## Goal

Model Vertex's content in Sanity, give authors a standalone Studio to edit it, and give the Next.js app a typed, server-only way to read it from a private dataset.

## Skills read

- `sanity-best-practices`: project structure, Next.js, schema, Studio structure, TypeGen, security

## Inspected

- `AGENTS.md`, `package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.gitignore`, `.env.example`, and the variable names only in `.env.local`
- The uncommitted Sanity scaffold: `app/studio/`, `sanity/`, `sanity.config.ts`, `sanity.cli.ts`
- The course and search components, and `lib/sample-courses.ts`, for the fields the UI needs
- The installed `next-sanity` 13.5.3 and `sanity` 7.1.0, and the bundled Next.js caching guide
- The Sanity project, read only

## Findings

- The scaffold embeds the Studio in Next.js, which `AGENTS.md` rules out.
- The `production` dataset is **public**. It holds 11 system documents and no content.
- The project has no API tokens. The Sanity CLI is signed in.
- CORS already allows `localhost:3333` and `localhost:3000`.
- `cacheComponents` is on, so cached reads use `'use cache'`.

## Decided by the user

1. The Studio is standalone in `studio/`. The Next.js app stays at the repo root.
2. The dataset becomes private.

## Decisions and assumptions

1. **"Structure" in the request is read as "instructor"**, the fifth content type in `AGENTS.md`. The Studio's navigation structure is built too.
2. **Left for their own features:** the video document, agent context document, progress records and write token.
3. **Cached reads, not Live Content.** Queries use `'use cache'` with the `minutes` profile and a `sanity` tag. `sanity/lib/live.ts` is removed. Live updates, draft previews and revalidation webhooks are not included.
4. **Pages are not wired up.** The homepage keeps its sample courses, because the dataset is empty and would leave it blank. No seed content is added.
5. **Price** is a number in US dollars, and 0 means free. **Durations** are whole seconds on the lesson. Course totals are derived.
6. **Outcome icons** are picked from a short fixed list of names, which the UI will map to Lucide icons.
7. **Code in notes** is a small object with a language and the code, so no extra Studio plugin is needed.
8. **Generated types are committed**, so the app type checks without running the Studio.

## Content model

All in `studio/schemaTypes/`. R means required.

| Type | Kind | Fields |
| --- | --- | --- |
| `course` | document | title R, slug R, summary R, coverImage (with alt), level R (Beginner, Intermediate, Advanced), price R, popular, studentCount, outcomes[], instructor R (reference), category R (reference), modules[] R |
| `module` | object | title R, summary, lessons[] R (references, no duplicates) |
| `outcome` | object | icon R, title R, description R |
| `lesson` | document | title R, slug R, videoUrl R, poster (with alt), durationSeconds R, freePreview, studentCount, keyPoints[], notes (Portable Text), proTip, resources[] |
| `resource` | object | type R (document, link, code, download), title R, description, url R |
| `instructor` | document | name R, slug R, photo (with alt), expertise R, bio (Portable Text) |
| `category` | document | title R, slug R, description |
| `blockContent` | Portable Text | paragraphs, H2, H3, quotes, lists, bold, italic, inline code, links, images, `codeBlock` |
| `codeBlock` | object | language, code R |

- `videoUrl` accepts only HTTPS links to YouTube, Vimeo or Bunny.
- Prices, counts and durations cannot be negative. Alt text is required once an image is set.
- Module and lesson numbers are never stored. A lesson does not store its course.
- Every type gets an icon and a useful list preview.

**Studio navigation:** Courses and Lessons, a divider, then Instructors and Categories. Vision stays available.

## Data layer

In `sanity/lib/`, all starting with `import "server-only"` except the image helper:

- `client.ts`: reads published content from the private dataset with `SANITY_API_READ_TOKEN`. Fails with a clear message when the token is missing.
- `queries.ts`: GROQ wrapped in `defineQuery`, with explicit projections.
- `data.ts`: the cached functions that pages call.

| Function | Returns |
| --- | --- |
| `getCourses()` | Catalog cards: summary fields, instructor, category, module count, lesson count, total seconds |
| `getCourse(slug)` | The full course with its ordered modules and lessons |
| `getLesson(slug)` | The lesson, with its parent course, outline and instructor found by reverse reference |
| `getInstructors()`, `getInstructor(slug)` | The list, and a profile with that instructor's courses |
| `getCategories()` | Categories with course counts |
| `getCourseSlugs()`, `getLessonSlugs()`, `getInstructorSlugs()` | Slugs for static params |

Single-item functions return `null` when nothing matches.

## Files

- **New:** `studio/` (`package.json`, `package-lock.json`, `tsconfig.json`, `sanity.config.ts`, `sanity.cli.ts`, `structure.ts`, `.env.example`, `schemaTypes/`), `sanity/lib/queries.ts`, `sanity/lib/data.ts`, `sanity.types.ts`
- **Changed:** `sanity/env.ts`, `sanity/lib/client.ts`, `sanity/lib/image.ts`, `package.json`, `package-lock.json`, `tsconfig.json` and `eslint.config.mjs` (leave `studio/` to its own checks), `.gitignore`, `.env.example`
- **Removed, all uncommitted scaffold:** `app/studio/`, root `sanity.config.ts` and `sanity.cli.ts`, `sanity/structure.ts`, `sanity/schemaTypes/`, `sanity/lib/live.ts`
- **Dependencies:** `sanity`, `@sanity/vision` and `styled-components` move to `studio/`, which also gets `@sanity/icons`. The app adds `server-only`.
- **Local only:** `studio/.env.local`, holding the project ID and dataset name

## Changes to the live Sanity project

1. `sanity datasets visibility set production private`. If the plan does not allow it, stop and report.
2. `sanity schemas deploy`, so Sanity tooling can read the schema.

The Studio application is **not** deployed here. It needs a public hostname, and it is required before search work starts.

## Security

- The read token is server only, never has a `NEXT_PUBLIC_` or `SANITY_STUDIO_` prefix, and is never printed or committed.
- The user creates it in Sanity Manage with the **Viewer, Published documents only** role and an expiry, then adds it to `.env.local`.
- User input reaches GROQ only as parameters.
- The Studio holds no token. Authors sign in with Sanity.

## Acceptance criteria

- The Studio runs at `localhost:3333` with the four document types, and its validation works.
- `/studio` no longer exists in the Next.js app.
- An anonymous query to the dataset returns no content.
- Query results are typed from the schema, with no hand-written result types.
- Importing the client or data functions from a client component fails the build.
- The homepage and auth pages look and work as before.

## Checks

- **Studio:** `npx tsc --noEmit`, `npx sanity schemas validate`, `npm run typegen`, `npm run build`, and a dev server start
- **App:** `npx tsc --noEmit`, `npm run lint`, `npm run build`, and a dev server start
- **Queries:** run against temporary local fixtures covering module order, derived totals, the reverse reference and missing slugs. With a token in place, also run against the live dataset.
- **Secrets:** search the built browser files for Sanity tokens

## Manual test

1. In `studio/`, run `npm run dev`, open `http://localhost:3333` and sign in.
2. Create a category, an instructor and two lessons. Try a video URL from another site and check that it is rejected.
3. Create a course with one module that references both lessons, then publish everything.
4. In Vision, run `*[_type == "course"]{title, "lessons": modules[].lessons[]->title}` and check the order.
5. At the repo root, run `npm run dev`. The homepage looks unchanged, and `http://localhost:3000/studio` returns 404.
