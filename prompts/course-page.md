# Build the course page

## Goal

Build the course detail page at `/courses/[slug]`, showing live Sanity content with the existing Vertex design system. No reference image was given, so the layout below uses existing components and patterns only.

## Skills read

- `sanity-best-practices`

## Inspected

- `AGENTS.md`, `design/design-system.md`, earlier prompts
- `sanity/lib/*`, `sanity.types.ts`, `studio/schemaTypes/`
- `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, `next.config.ts`, `proxy.ts`
- `components/course/*`, `components/layout/*`, `components/ui/*`
- Next docs: dynamic routes with Cache Components, `generateStaticParams`, `notFound`, `not-found.js`
- Live content, read only: 10 courses, each with a 16:9 cover, a student count, 4 modules of 3 lessons and an instructor with a photo. 10 of the 120 lessons are free previews. No lesson belongs to two courses.

## Layout, top to bottom

| Section | Content | Built with |
| --- | --- | --- |
| Navigation | Courses marked current, compact search | `SiteHeader` |
| Hero, left | Link back to Courses, category and Popular badges, title, summary, then level, modules, lessons, duration and students | `Badge`, `Icon`, type tokens |
| Hero, right | Cover, price, Start course button | Opaque card in the `CourseCard` style, `ButtonLink` |
| What you'll learn | One card per learning outcome | `OutcomeCard` |
| Course content | Modules that open to show their lessons. The first starts open. | `CourseOutline` |
| Your instructor | Photo, name, expertise, link to their page | `InstructorCard` |

`Backdrop` sits behind the hero, as on the homepage. On mobile everything stacks in one column: hero text, cover card, then the sections, with space for the tab bar.

## Decisions and assumptions

1. **No learner progress yet.** Nothing stores it, so the page does not show "0 of 3" or completion marks. `CourseOutline` gets an optional lesson status. Without one, a module shows "3 lessons" and its rows have no mark. Existing uses look the same.
2. **Start course** opens the first lesson. There is no enrolment or checkout, so the price is display only, and 0 shows as "Free".
3. **Lesson links** go to `/lessons/[slug]`, because lessons are looked up by slug alone. Lesson, instructor, catalog and search pages are not built, so those links return 404 for now.
4. **Free preview** is a neutral badge on the lesson row. It is a label, not access control.
5. **Module summaries** appear at the top of each open module.
6. **Missing content:** no cover shows `CoverArt`, no photo shows initials, and no outcomes hides that section.
7. **Unknown slugs** show a not-found state with a link to the catalog.
8. **Images** use `next-sanity/image`, which resizes on the Sanity CDN and respects the editor's crop and hotspot.
9. **Rendering:** known courses are prerendered with `generateStaticParams` and use the existing cached `getCourse`. The query does not change.
10. **Homepage cards** still use sample courses whose slugs are not in Sanity, so they would open the not-found state. Replacing them is a separate question, answered at approval.

## Files

- `app/courses/[slug]/page.tsx`: new, the page and its metadata
- `app/courses/[slug]/not-found.tsx`: new
- `components/course/outcome-icon.tsx`: new, maps the 11 stored icon names to Lucide icons
- `components/ui/sanity-image.tsx`: new, Sanity image with crop, sizes and alt text
- `components/course/course-outline.tsx`, `lesson-row.tsx`, `module-header.tsx`: optional status, free preview badge, module summary
- `lib/format-course.ts`: new, course duration, price, level and student count as text
- Only if approved: `app/page.tsx` uses `getCourses()`, and `lib/sample-courses.ts` is deleted

## Requirements

- Semantic tokens and existing components only. No new dependencies.
- Content is opaque. Glass stays on the navigation, and never sits on glass.
- One primary button, one `h1`, and headings in order.
- Server Components, apart from the existing client ones.
- Works in light and dark, and with the keyboard alone.

## Security

- All content is fetched on the server. The read token never reaches the browser.
- The slug is passed to GROQ as a parameter, never joined into the query.
- The page is public and writes nothing.

## Acceptance criteria

- All 10 courses render their own Sanity content, with module and lesson numbers derived from order.
- An unknown slug shows the not-found state.
- The title and description metadata come from the course.
- No horizontal scroll at 390px, and nothing hides behind the tab bar.
- `/design-system` looks unchanged, and there are no console or hydration errors.

## Checks

- `npx tsc --noEmit`, `npm run lint`, `npm run build`
- All 10 course URLs and one unknown slug return the expected page
- Screenshots at 1440px and 390px, in light and dark
- The read token does not appear in the browser bundle

## Manual test

1. Run `npm run dev` and open `http://localhost:3000/courses/nextjs-app-router-in-depth`.
2. Compare the title, price, outcomes and modules with the course in the Studio.
3. Open and close modules with the mouse, then with Tab and Enter.
4. Check that Start course points to the first lesson (404 for now).
5. Open `/courses/python-for-data-work`. The price reads "Free".
6. Open `/courses/not-a-course`. The not-found state links to the catalog.
7. Narrow the window to 390px, and switch the OS between light and dark.
