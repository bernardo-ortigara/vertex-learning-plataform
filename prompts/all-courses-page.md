# Build the all courses page

## Goal

Build `/courses`, a simple page listing every Sanity course with the existing design system. No reference image was given.

## Skills read

- `sanity-best-practices`, read earlier in this session

## Inspected

- `app/page.tsx`, `app/courses/[slug]/page.tsx`, `components/course/course-card.tsx`, `components/ui/*`
- `getCourses()` in `sanity/lib/data.ts`, which already returns everything the cards need
- Live content: 10 courses, all with a cover, price and instructor

## Layout

1. `SiteHeader`, with Courses marked current and the compact search
2. Title "All courses", with the course count below it
3. Every course as a `CourseCard`, in a 3, 2, 1 column grid, sorted by title

## Decisions and assumptions

1. **Kept simple:** no filters, sorting, pagination or backdrop. Ten courses fit on one page.
2. **Cards** show the cover, Popular badge, title, summary, level, modules, duration, instructor and price.
3. **Shared mapping:** the homepage and this page both turn a Sanity course into a card, so that moves into one small component. The homepage keeps hiding instructor, price and Popular, and looks the same.
4. **No courses:** the page shows the existing `EmptyState` with a link to the homepage.
5. **Progress** is left out, because nothing stores it yet.

## Files

- `app/courses/page.tsx`: new
- `components/course/sanity-course-card.tsx`: new, the shared mapping
- `app/page.tsx`: uses the shared component

## Requirements

- Existing tokens and components only. No new dependencies or queries.
- Server Components. One `h1`, with headings in order.
- Mobile keeps 16px margins and leaves space for the tab bar.

## Security

Content is fetched on the server with the existing cached read. The page is public and writes nothing.

## Acceptance criteria

- All 10 courses appear, and each card opens its course page.
- "All courses", "View all courses" and "Explore Courses" links no longer return 404.
- The homepage looks unchanged.
- No horizontal scroll at 390px, and no console errors apart from pages not built yet.

## Checks

- `npx tsc --noEmit`, `npm run lint`, `npm run build`
- Browser check at 1440px and 390px, in light and dark

## Manual test

1. Run `npm run dev` and open `http://localhost:3000/courses`.
2. Check that 10 courses are listed, then open one.
3. Click "All courses" on the course page to come back.
4. Narrow the window to 390px. The cards stack.
