# Build the lesson page and remove prices

## Goal

1. Build `/lessons/[slug]` from the Vertex design system and the seeded Sanity lessons, with the video playing on the page.
2. Remove course prices everywhere, because Vertex takes no payments.

## Skills read

- `sanity-best-practices`, with its Portable Text guide
- `figma-design-to-code`

## Inspected

- `AGENTS.md`, `design/design-system.md`, earlier prompts
- Figma: mobile lesson page (17:817) and course outline sheet (17:876). There is no desktop lesson page.
- `sanity/lib/*`, `studio/schemaTypes/`, `app/courses/`, `app/design-system/`, `components/course/*`, `components/layout/*`, `components/ui/*`, `lib/format-course.ts`
- Next docs: `useSearchParams`
- Live content, read only: 120 lessons, all on YouTube, each in exactly one course. All have notes, key points and resources. 34 have a pro tip. All 10 courses have a price.

## Lesson page layout

Mobile follows Figma, top to bottom. Desktop has no design, so it uses the same content with the existing `CourseSidebar` on the right.

| Section | Content | Built with |
| --- | --- | --- |
| Navigation | Courses marked current, compact search | `SiteHeader` |
| Video | 16:9 provider embed with rounded corners | `LessonVideo`, new |
| Heading | "Lesson 2.1 in Module title", lesson title, then duration, students and Free preview | type tokens, `Badge` |
| Outline, mobile and tablet | "Course outline, 12 lessons" opens a sheet | `OutlineSheet` |
| Outline, desktop | Sticky glass sidebar that scrolls inside itself, current module open | `CourseSidebar` |
| Tabs | Notes (with the pro tip), Key points, Resources | `Tabs`, `ProTip`, `ResourceRow` |
| Instructor | Link to the instructor's page | `InstructorCard` |

The course title in the sidebar, and a link above the lesson heading, lead back to the course.

## Decisions and assumptions

1. **Player:** the provider's own embed, with no custom player and no autoplay. YouTube uses `youtube-nocookie.com`. Vimeo and Bunny links also get embed URLs, because the Studio accepts them. Only YouTube can be tested with live content.
2. **Start time:** `/lessons/[slug]?t=95` starts the video at 95 seconds, ready for search results. Invalid values are ignored.
3. **No progress yet.** Nothing stores it, so the progress bar, completion marks and "6 of 24" from Figma are left out. `completed` becomes optional on `CourseSidebar` and `OutlineSheet`, and `/design-system` still shows them.
4. **Notes** render every block the schema allows: headings, lists, quotes, links, images and code.
5. **Missing content:** an unsupported video URL shows a short message in the video frame. An empty tab is hidden.
6. **Unknown slugs** show a not-found state with a link to the catalog.
7. **SQL injection lesson:** earlier work found its video is dead. The page works, but YouTube shows its own error. It needs a new URL in the Studio.
8. **Left out:** progress saving, video play analytics, next and previous buttons, and the instructor page, whose links still return 404.

## Removing prices

- **App:** the course page, course cards, `formatPrice`, the query and the `/design-system` sample
- **Studio:** the `price` field on `course`, then regenerated types
- **`AGENTS.md`:** the two mentions of price, so it is not added back
- **Live data:** see below

## Changes to the live Sanity project

1. Save the 10 current prices to a local backup outside the repo.
2. Unset `price` on the 10 published courses and any drafts of them. Otherwise the Studio warns about an unknown field on every course.
3. Run `sanity schemas deploy`.

Nothing else is edited, and the Studio application is not deployed.

## Files

- **New:** `app/lessons/[slug]/page.tsx`, `app/lessons/[slug]/not-found.tsx`, `components/lesson/lesson-video.tsx`, `components/lesson/lesson-notes.tsx`, `lib/video-embed.ts`
- **Lesson changes:** `components/course/course-sidebar.tsx`, `components/course/outline-sheet.tsx`
- **Price changes:** `app/courses/[slug]/page.tsx`, `app/design-system/page.tsx`, `components/course/course-card.tsx`, `components/course/sanity-course-card.tsx`, `lib/format-course.ts`, `sanity/lib/queries.ts`, `sanity.types.ts`, `studio/schemaTypes/documents/course.ts`, `AGENTS.md`

## Requirements

- Existing tokens and components, and no new dependencies.
- Glass only on the navigation, sidebar and sheet, never nested.
- One `h1`, with headings in order. The video frame has a title for screen readers.
- Lessons are prerendered with the existing cached `getLesson`. Only the player reads the start time in the browser.
- Works in light and dark, and with the keyboard alone.

## Security

- Content is fetched on the server, and the read token never reaches the browser.
- The embed URL is rebuilt from a checked host and video ID. A stored URL is never passed straight to the iframe.
- The live price change uses the signed-in Sanity CLI. No write token is created.
- The page is public and writes nothing. Free preview stays a label.

## Acceptance criteria

- All 120 lesson URLs render their own content, with numbers derived from order.
- The video plays on the page, and `?t=95` starts it at 1:35.
- Start course and every outline row open a real lesson.
- No price appears in the app, schema, queries or live courses.
- No horizontal scroll at 390px, and nothing hides behind the tab bar.
- No console or hydration errors from our code.

## Checks

- **App:** `npx tsc --noEmit`, `npm run lint`, `npm run build`
- **Studio:** `npm run typecheck`, `npx sanity schemas validate`, `npm run typegen`, `npx sanity documents validate`
- All 120 lesson URLs and one unknown slug return the expected page
- Embed URLs checked for each provider's link formats, and for bad input
- Browser check at 1440px and 390px, in light and dark, including playback
- The read token does not appear in the browser bundle

## Manual test

1. Run `npm run dev` and open `http://localhost:3000/courses/nextjs-app-router-in-depth`. No price is shown.
2. Click Start course. The first lesson opens. Play the video.
3. Add `?t=95` to the URL. The video starts at 1:35.
4. Switch between Notes, Key points and Resources.
5. Pick another lesson in the sidebar. The video, heading and highlighted row change.
6. Narrow the window to 390px. The sidebar becomes a Course outline button that opens a sheet.
7. Open `/lessons/not-a-lesson`. The not-found state links to the catalog.
8. In the Studio, open a course. There is no price field and no unknown field warning.
